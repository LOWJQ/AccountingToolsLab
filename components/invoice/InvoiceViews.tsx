"use client";

import dynamic from "next/dynamic";

function PendingDialog({ children }: { children: string }) {
  return (
    <p className="pointer-events-none fixed bottom-[max(1rem,env(safe-area-inset-bottom))] end-4 z-modal rounded-lg border border-control-border bg-surface px-4 py-3 text-sm font-medium text-tool-text shadow-popover" role="status">
      {children}
    </p>
  );
}

export const InvoiceModals = dynamic(() => import("./InvoiceModals").then(module => module.InvoiceModals), {
  loading: () => <PendingDialog>Loading confirmation…</PendingDialog>
});

export const SavedInvoicesModal = dynamic(() => import("./SavedInvoicesModal").then(module => module.SavedInvoicesModal), {
  loading: () => <PendingDialog>Loading saved documents…</PendingDialog>
});

export const InvoiceDownloadComplete = dynamic(() => import("./InvoiceDownloadComplete").then(module => module.InvoiceDownloadComplete), {
  loading: () => <p className="rounded-lg border border-control-border bg-surface-subtle p-5 text-sm text-tool-text" role="status">Loading download details…</p>
});
