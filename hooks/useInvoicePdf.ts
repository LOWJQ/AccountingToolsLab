"use client";

import { useCallback, useEffect, useRef, useState, type RefObject } from "react";
import type {
  InvoicePdfGenerationResult,
  InvoicePdfParams
} from "@/lib/invoice/invoice-pdf-generator";
import { calculateInvoiceLineItems } from "@/lib/invoice/invoice-calculations";
import { downloadBlob } from "@/lib/utils/download-blob";
import { openInvoicePdfPreview } from "@/lib/invoice/invoice-pdf-preview";

type UseInvoicePdfInput = {
  editorRef: RefObject<HTMLDivElement>;
  invoiceNumber: string;
  pdfParams: Omit<InvoicePdfParams, "output" | "previewItems">;
  saveUsedInvoiceNumber: (invoiceNumber: string) => void;
};

export type InvoicePdfStatus = {
  message: string;
  type: "error" | "warning";
};

export type InvoicePdfStage = "closed" | "downloaded";

function getPdfWarningMessage(result: InvoicePdfGenerationResult): string {
  const hasLogoWarning = result.warnings.includes("business-logo-skipped");
  const hasQrWarning = result.warnings.includes("payment-qr-skipped");

  if (hasLogoWarning && hasQrWarning) {
    return "The invoice was created, but the uploaded logo and payment QR image could not be added. Try re-uploading the images if needed.";
  }

  if (hasLogoWarning) {
    return "The invoice was created, but the uploaded logo could not be added. Try re-uploading the logo if needed.";
  }

  return "The invoice was created, but the payment QR image could not be added. Try re-uploading the QR image if needed.";
}

export function useInvoicePdf({
  editorRef,
  invoiceNumber,
  pdfParams,
  saveUsedInvoiceNumber
}: UseInvoicePdfInput) {
  const documentName = pdfParams.labels?.documentName ?? "Invoice";
  const [isGeneratingPdf, setIsGeneratingPdf] = useState(false);
  const [pdfStatus, setPdfStatus] = useState<InvoicePdfStatus | null>(null);
  const [pdfStage, setPdfStage] = useState<InvoicePdfStage>("closed");
  const [completedPdf, setCompletedPdf] = useState<{
    blob: Blob; fileName: string; invoiceNumber: string; customerName: string; total: string;
  } | null>(null);
  const previewTabsRef = useRef<Array<{ tab: Window; url: string }>>([]);
  const generatingRef = useRef(false);
  const downloadPosition = useRef<number | null>(null);
  const restorePosition = useRef<number | null>(null);
  const [hasOpenPreviews, setHasOpenPreviews] = useState(false);

  useEffect(() => {
    if (!hasOpenPreviews) return;
    const timer = window.setInterval(() => {
      previewTabsRef.current = previewTabsRef.current.filter((preview) => {
        if (!preview.tab.closed) return true;
        URL.revokeObjectURL(preview.url);
        return false;
      });
      if (previewTabsRef.current.length === 0) setHasOpenPreviews(false);
    }, 1000);
    return () => window.clearInterval(timer);
  }, [hasOpenPreviews]);

  useEffect(() => {
    return () => {
      previewTabsRef.current.forEach((preview) => URL.revokeObjectURL(preview.url));
      previewTabsRef.current = [];
    };
  }, []);

  useEffect(() => {
    const top = restorePosition.current;
    if (pdfStage !== "closed" || top === null) return;

    const frame = window.requestAnimationFrame(() => {
      restorePosition.current = null;
      const downloadButtons = editorRef.current?.querySelectorAll<HTMLButtonElement>("[data-editor-download]") ?? [];
      const downloadButton = Array.from(downloadButtons).find((button) => button.getClientRects().length > 0);
      window.scrollTo({ top, behavior: "auto" });
      downloadButton?.focus({ preventScroll: true });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [editorRef, pdfStage]);

  const buildPreviewItems = useCallback(
    () =>
      calculateInvoiceLineItems(pdfParams.invoiceData.items).map((item, index) => ({
        ...item,
        description:
          pdfParams.invoiceData.items[index]?.description.trim() || `Item ${index + 1}`
      })),
    [pdfParams.invoiceData.items]
  );

  const generatePdf = useCallback(async () => {
    const { generateInvoicePdf } = await import("@/lib/invoice/invoice-pdf-generator");
    return generateInvoicePdf({ ...pdfParams, output: "blob", previewItems: buildPreviewItems() });
  }, [buildPreviewItems, pdfParams]);

  const createInvoicePdf = useCallback(async (action: "preview" | "download") => {
    if (generatingRef.current) return;
    generatingRef.current = true;
    if (action === "download") downloadPosition.current = window.scrollY;
    setIsGeneratingPdf(true);
    setPdfStatus(null);
    try {
      let result: InvoicePdfGenerationResult;
      if (action === "preview") {
        const preview = await openInvoicePdfPreview(generatePdf, documentName);
        if (preview.status !== "opened") {
          setPdfStatus({ type: "warning", message: preview.status === "blocked"
            ? "Allow popups to preview, or use Download PDF."
            : "Preview closed. You can open it again." });
          return;
        }
        previewTabsRef.current.push({ tab: preview.tab, url: preview.url });
        setHasOpenPreviews(true);
        result = preview.pdf;
      } else {
        result = await generatePdf();
      }

      if (!result.blob || !result.fileName) {
        throw new Error("The invoice PDF could not be created.");
      }

      if (result.warnings.length > 0) {
        setPdfStatus({ message: getPdfWarningMessage(result).replace(/invoice/g, documentName.toLowerCase()), type: "warning" });
      }

      if (action === "download") {
        downloadBlob(result.blob, result.fileName);
        setCompletedPdf({
          blob: result.blob, fileName: result.fileName, invoiceNumber,
          customerName: pdfParams.invoiceData.customerName,
          total: pdfParams.formatCurrency(pdfParams.calculation.total)
        });
        setPdfStage("downloaded");
      }
      // The native viewer can download or print without notifying the editor.
      saveUsedInvoiceNumber(invoiceNumber);
    } catch {
      setPdfStatus({
        message:
          `${documentName} PDF could not be generated. Please try again, or remove uploaded images and download again.`,
        type: "error"
      });
      setPdfStage("closed");
    } finally {
      generatingRef.current = false;
      setIsGeneratingPdf(false);
    }
  }, [
    generatePdf,
    documentName,
    invoiceNumber,
    pdfParams,
    saveUsedInvoiceNumber
  ]);

  const prepareInvoicePdf = useCallback(() => createInvoicePdf("preview"), [createInvoicePdf]);
  const downloadInvoicePdf = useCallback(() => createInvoicePdf("download"), [createInvoicePdf]);

  const returnToEditor = useCallback(() => {
    downloadPosition.current = null;
    restorePosition.current = null;
    setPdfStage("closed");
    setCompletedPdf(null);
    setPdfStatus(null);
  }, []);

  const editCompletedPdf = useCallback(() => {
    const top = downloadPosition.current;
    returnToEditor();
    restorePosition.current = top;
  }, [returnToEditor]);

  const downloadCompletedPdf = useCallback(() => {
    if (completedPdf) downloadBlob(completedPdf.blob, completedPdf.fileName);
  }, [completedPdf]);

  const clearPdfStatus = useCallback(() => {
    setPdfStatus(null);
  }, []);

  return {
    clearPdfStatus,
    returnToEditor,
    completedPdf,
    downloadCompletedPdf,
    downloadInvoicePdf,
    editCompletedPdf,
    isGeneratingPdf,
    pdfStage,
    pdfStatus,
    prepareInvoicePdf
  };
}
