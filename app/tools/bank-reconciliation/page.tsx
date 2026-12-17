import Link from "next/link";
import { ReconciliationWorkspace } from "@/components/reconciliation/ReconciliationWorkspace";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { SoftwareApplicationJsonLd } from "@/components/seo/SoftwareApplicationJsonLd";
import { FAQJsonLd } from "@/components/seo/FAQJsonLd";
import { FAQSection } from "@/components/tools/FAQSection";
import { RelatedToolLinks } from "@/components/tools/RelatedToolLinks";
import { ToolPageLayout } from "@/components/tools/ToolPageLayout";
import { createMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/seo/site";

export const metadata = createMetadata({
  title: "Free Bank Reconciliation Tool | Excel & CSV Matcher",
  description: "Match bank statement and cashbook Excel or CSV files in your browser. Review unmatched items, possible duplicates, bank fees and combined payments. Free, no sign-up.",
  path: "/tools/bank-reconciliation"
});

const faqs = [
  { question: "Will this work with different banks?", answer: "It supports CSV, TSV and Excel (.xlsx) transaction exports through column mapping. Check the preview to confirm dates and money direction. A header row and transaction amounts are required; running balances alone and PDFs are not supported. Compatibility has not been verified against every bank or export channel." },
  { question: "Are my bank statement and cashbook files uploaded?", answer: "No. Excel and CSV parsing, transaction matching and report creation happen in this browser tab. The tool has no file-upload endpoint, bank connection or AI service. Files and review decisions are not saved automatically. Download your report before closing the tab. Normal page requests still reach the website hosting service." },
  { question: "Which file and date formats are supported?", answer: "Choose CSV, TSV or .xlsx files up to 5 MB, with up to 10,000 transaction rows. Excel files can have up to 30 worksheets; choose the one to compare. A header, date and signed amount or money-in/out columns are required. Dates support Excel date cells, year-first dates, day-first or month-first numeric dates, and English or Malay month names. Two-digit years use 2000–2099 unless you select 1900–1999. Confirm ambiguous dates in the preview. Amounts support up to two decimals. Password-protected and older .xls files are not supported. Excel formulas use saved values; recalculate and save the workbook before importing." },
  { question: "Can one bank deposit match several cashbook entries?", answer: "Yes. The tool suggests groups of two or three transactions in the same money direction whose amounts add up exactly within your date window. Combined suggestions need your approval. When several combinations could work, the rows stay unmatched for manual review. Large candidate pools and the total search effort are bounded to keep the browser responsive; any search limits are shown with the results." },
  { question: "Does an unmatched item mean there is an accounting error?", answer: "No. It may be a timing difference, an unrecorded fee, a duplicate export, a different reference or a missing transaction. The tool labels possible causes as clues, not confirmed facts. Check the original records and subsequent statement before making an accounting adjustment." },
  { question: "Does matching every transaction prove the bank account reconciles?", answer: "No. This tool compares exported transactions. A complete bank reconciliation also checks the statement and cashbook closing balances, previous outstanding items, the statement period and any required accounting adjustments. The net movement difference shown here is not a closing balance difference." },
  { question: "Can I change a match and download the results?", answer: "Yes. Accept or reject suggestions, unmatch an automatic match, or select equal-value bank and cashbook transactions to match manually. Undo restores recent match changes. Download an Excel working paper with a summary, matched items, items needing review, reviewer notes and any excluded rows. CSV reports remain available. Both retain source file names, worksheet names for Excel imports, source row numbers, amounts and review decisions." },
  { question: "Can I compare different currencies or import a PDF bank statement?", answer: "Use one bank account and one currency per comparison. The currency selection labels amounts and does not convert them. If your files include a currency column, conflicting currencies are flagged as invalid. This version accepts transaction CSV, TSV and Excel (.xlsx) files. It does not read PDFs or older .xls workbooks." }
];

export default function BankReconciliationPage() {
  const pageUrl = `${siteConfig.url}/tools/bank-reconciliation`;
  return <ToolPageLayout>
    <BreadcrumbJsonLd items={[{ name: "Home", url: siteConfig.url }, { name: "Tools", url: `${siteConfig.url}/tools` }, { name: "Bank Reconciliation Matcher", url: pageUrl }]} />
    <SoftwareApplicationJsonLd name="Bank Reconciliation Matcher" description={metadata.description as string} url={pageUrl} />
    <FAQJsonLd faqs={faqs} />
    <nav aria-label="Breadcrumb" className="text-sm text-slate-500"><ol className="flex flex-wrap items-center gap-2"><li><Link className="hover:text-slate-900" href="/">Home</Link></li><li aria-hidden="true">&gt;</li><li><Link className="hover:text-slate-900" href="/tools">Tools</Link></li><li aria-hidden="true">&gt;</li><li className="font-medium text-slate-700">Bank Reconciliation Matcher</li></ol></nav>
    <ReconciliationWorkspace intro={<div>
      <h1 className="page-title text-slate-950">Bank Reconciliation Matcher</h1>
      <p className="mt-3 reading-copy text-black">
        Compare a bank statement and cashbook in Excel or CSV. Review matches and download a
        working paper.
      </p>
      <p className="mt-2 text-sm leading-6 text-slate-600">
        Files are processed on this device. Download your report before closing the tab.
      </p>
    </div>}>

      <section className="border-t border-slate-200 pt-6">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          How to review your bank reconciliation
        </h2>
        <p className="mt-3 reading-copy text-black">
          Compare files for the same bank account and period. In the preview, check dates,
          amounts and money direction. Include references and descriptions when available,
          then review suggested matches before exporting your Excel or CSV report.
        </p>
        <p className="mt-3 reading-copy text-black">
          Confirm opening and closing balances and carry-forward items separately.
          The matcher identifies differences for review and leaves ledger entries unchanged.
        </p>
        <details className="mt-2">
          <summary className="min-h-11 w-fit cursor-pointer rounded py-3 text-sm font-semibold focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus">
            How to investigate unmatched transactions
          </summary>
          <ul className="mt-5 list-disc space-y-3 pl-5 text-base leading-7 text-black">
            <li className="pl-1">
              <strong>Timing differences.</strong> Cashbook items near the statement end may not
              have cleared. Confirm them against the next bank statement.
            </li>
            <li className="pl-1">
              <strong>Possible duplicates.</strong> Repeated dates, amounts and references may
              indicate a repeated import or a genuine repeat payment. Nothing is deleted
              automatically.
            </li>
            <li className="pl-1">
              <strong>Transposed amounts.</strong> A nearby transaction with the same reference
              or description may have two digits swapped, such as 1,250 and 1,520. Check the
              source record.
            </li>
            <li className="pl-1">
              <strong>Bank charges.</strong> Bank-only withdrawals mentioning fees or charges
              are highlighted for review. Confirm whether a cashbook entry is needed.
            </li>
            <li className="pl-1">
              <strong>Combined payments.</strong> A single deposit or payment may cover several
              cashbook entries. Compare the components and their total before accepting.
            </li>
          </ul>        </details>
      </section>

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          Keep client transaction data local
        </h2>
        <p className="mt-3 reading-copy text-black">
          Your files are read and compared on this device. Financial contents, file names and
          review decisions are not sent to an AccountingToolsLab upload service, an AI provider
          or analytics. The comparison stays in memory until you leave or clear the page.
        </p>
        <p className="mt-3 reading-copy text-black">
          Reports contain the transaction details you imported, so store them privately. There
          is no automatic backup or browser history of reconciliations. See the{" "}
          <Link className="underline underline-offset-4" href="/privacy-policy">
            Privacy Policy
          </Link>{" "}
          for normal website hosting and storage information.
        </p>
      </section>

      <FAQSection eyebrow="" faqs={faqs} title="Bank Reconciliation Tool FAQs" />

      <RelatedToolLinks tools={[
        { href: "/tools/cash-flow-calculator", label: "Cash Flow Calculator" },
        { href: "/tools/journal-entry-checker", label: "Journal Entry Checker" }
      ]} />
    </ReconciliationWorkspace>
  </ToolPageLayout>;
}
