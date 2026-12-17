"use client";

import { useEffect, useRef } from "react";
import { trapModalFocus } from "@/components/invoice/modal-focus";

type InvoiceModalsProps = {
  documentKind?: "invoice" | "receipt";
  isClearEverythingModalOpen: boolean;
  onCancelClearEverything: () => void;
  onConfirmClearEverything: () => void;
};

export function InvoiceModals({
  documentKind = "invoice",
  isClearEverythingModalOpen,
  onCancelClearEverything,
  onConfirmClearEverything
}: InvoiceModalsProps) {
  const cancelButtonRef = useRef<HTMLButtonElement>(null);
  const clearEverythingDialogRef = useRef<HTMLDivElement>(null);
  const previousActiveElementRef = useRef<HTMLElement | null>(null);
  const isAnyModalOpen = isClearEverythingModalOpen;

  useEffect(() => {
    if (!isAnyModalOpen) {
      return;
    }

    previousActiveElementRef.current =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;

    const previousOverflow = document.body.style.overflow;
    const previousPaddingRight = document.body.style.paddingRight;
    const scrollbarWidth = window.innerWidth - document.documentElement.clientWidth;

    document.body.style.overflow = "hidden";

    if (scrollbarWidth > 0) {
      document.body.style.paddingRight = `${scrollbarWidth}px`;
    }

    return () => {
      document.body.style.overflow = previousOverflow;
      document.body.style.paddingRight = previousPaddingRight;

      const previousActiveElement = previousActiveElementRef.current;

      if (previousActiveElement && document.contains(previousActiveElement)) {
        previousActiveElement.focus();
      }

      previousActiveElementRef.current = null;
    };
  }, [isAnyModalOpen]);

  useEffect(() => {
    if (!isClearEverythingModalOpen) {
      return;
    }

    cancelButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onCancelClearEverything();
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isClearEverythingModalOpen, onCancelClearEverything]);

  return (
    <>
      {isClearEverythingModalOpen ? (
        <div
          className="editor-dialog-backdrop"
          onClick={onCancelClearEverything}
        >
          <div
            aria-labelledby="clear-invoice-draft-title"
            aria-modal="true"
            className="max-h-full w-full max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-stone-200 bg-surface p-5 shadow-2xl sm:p-6"
            onKeyDown={(event) => trapModalFocus(event, clearEverythingDialogRef.current)}
            onClick={(event) => event.stopPropagation()}
            ref={clearEverythingDialogRef}
            role="dialog"
          >
            <p className="text-sm font-medium capitalize tracking-wide text-slate-500">{documentKind}</p>
            <h2
              className="mt-2 text-xl font-semibold tracking-tight text-stone-950"
              id="clear-invoice-draft-title"
            >
              Clear this {documentKind} and your business details?
            </h2>
            <p className="mt-3 text-sm leading-6 text-stone-600">
              {documentKind === "receipt"
                ? "This clears the current receipt and your saved receipt business details and logo. Other saved receipts and your last used receipt number are kept."
                : "This clears the invoice you are working on and the saved business details, logo, and payment information. Your other saved invoices are not affected, and your last used invoice number stays the same."}
            </p>
            <div className="mt-6 flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
              <button
                className="inline-flex h-11 items-center justify-center rounded-xl border border-stone-300 px-5 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none"
                onClick={onCancelClearEverything}
                ref={cancelButtonRef}
                type="button"
              >
                Cancel
              </button>
              <button
                className="inline-flex h-11 items-center justify-center rounded-xl bg-red-700 px-5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-red-800 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none"
                onClick={onConfirmClearEverything}
                type="button"
              >
                Clear everything
              </button>
            </div>
          </div>
        </div>
      ) : null}

    </>
  );
}
