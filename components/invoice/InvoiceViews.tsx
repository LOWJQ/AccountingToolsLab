"use client";

import dynamic from "next/dynamic";

// These views are rendered only after the corresponding action. Keep the
// editor available immediately without downloading closed dialogs or a finish view.
export const InvoiceModals = dynamic(() => import("./InvoiceModals").then(module => module.InvoiceModals));
export const SavedInvoicesModal = dynamic(() => import("./SavedInvoicesModal").then(module => module.SavedInvoicesModal));
export const InvoiceDownloadComplete = dynamic(() => import("./InvoiceDownloadComplete").then(module => module.InvoiceDownloadComplete));
