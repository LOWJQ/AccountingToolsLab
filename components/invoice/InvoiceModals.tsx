"use client";

import { useEditorDialog } from "@/components/invoice/modal-focus";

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
  const dialogRef = useEditorDialog(isClearEverythingModalOpen);
  if (!isClearEverythingModalOpen) return null;

  return (
    <dialog
      aria-describedby="clear-invoice-draft-description"
      aria-labelledby="clear-invoice-draft-title"
      className="editor-dialog"
      onCancel={(event) => {
        event.preventDefault();
        onCancelClearEverything();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onCancelClearEverything();
      }}
      ref={dialogRef}
    >
      <div className="max-h-full w-full max-w-md overflow-y-auto overscroll-contain rounded-2xl border border-stone-950/20 bg-surface p-5 shadow-2xl sm:p-6">
        <p className="text-sm font-medium capitalize tracking-wide text-slate-500">{documentKind}</p>
        <h2 className="mt-2 text-xl font-semibold tracking-tight text-stone-950" id="clear-invoice-draft-title">
          Clear this {documentKind} and your business details?
        </h2>
        <p className="mt-3 text-sm leading-6 text-stone-600" id="clear-invoice-draft-description">
          {documentKind === "receipt"
            ? "This clears the current receipt and your saved receipt business details and logo. Other saved receipts and your last used receipt number are kept."
            : "This clears the invoice you are working on and the saved business details, logo, and payment information. Your other saved invoices are not affected, and your last used invoice number stays the same."}
        </p>
        <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:justify-end">
          <button
            className="inline-flex h-11 items-center justify-center rounded-xl border border-control-border px-5 text-sm font-semibold text-stone-800 transition-colors hover:bg-stone-50 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none"
            onClick={onCancelClearEverything}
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
    </dialog>
  );
}
