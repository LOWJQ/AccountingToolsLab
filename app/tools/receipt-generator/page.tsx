import { ReceiptGeneratorWorkspace } from "@/components/receipt/ReceiptGeneratorWorkspace";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { FAQJsonLd } from "@/components/seo/FAQJsonLd";
import { SoftwareApplicationJsonLd } from "@/components/seo/SoftwareApplicationJsonLd";
import { FAQSection } from "@/components/tools/FAQSection";
import { RelatedToolLinks } from "@/components/tools/RelatedToolLinks";
import { RelatedGuideCard } from "@/components/tools/RelatedGuideCard";
import { ToolPageLayout } from "@/components/tools/ToolPageLayout";
import { createMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/seo/site";
import Link from "next/link";

export const metadata = createMetadata({
  title: "Free Receipt Generator | Make a Payment Receipt PDF",
  description:
    "Create a payment receipt PDF with your business details, who paid, what for, the payment method, and the total. Free, no sign-up, runs in your browser.",
  path: "/tools/receipt-generator"
});

const receiptFaqs = [
  {
    question: "Do I need to give a receipt if I already sent an invoice?",
    answer:
      "An invoice and a receipt do different jobs, so many businesses issue both: the invoice asks for payment, the receipt confirms it arrived. Customers often need a receipt for their own bookkeeping or expense claims, even when they already hold your invoice."
  },
  {
    question: "Is a receipt the same as an official tax receipt?",
    answer:
      "No. This tool produces a normal business payment receipt. Requirements for tax invoices or official receipts under Malaysian SST or e-Invoice rules are separate, and can include registration numbers and other prescribed fields. Confirm your obligations with LHDN, RMCD, or a qualified adviser."
  },
  {
    question: "Can I add SST or another tax to a receipt?",
    answer:
      "Yes. Turn on the tax option and set a label and a percentage rate. The tax is calculated on the amount after any discount, and the receipt shows the subtotal, tax, and total paid separately."
  },
  {
    question: "Can I number receipts automatically?",
    answer:
      "Yes. If your receipt number ends in digits, such as REC-001, New receipt suggests the next available number and keeps your business details and logo. You can always type a different number yourself."
  }
];

const relatedTools = [
  {
    href: "/tools/invoice-generator",
    label: "Invoice Generator"
  },
  {
    href: "/tools/sst-calculator-malaysia",
    label: "SST Calculator Malaysia"
  },
  {
    href: "/tools/cash-flow-calculator",
    label: "Cash Flow Calculator"
  },
  {
    href: "/tools/bank-reconciliation",
    label: "Bank Reconciliation Matcher"
  }
];

export default function ReceiptGeneratorPage() {
  const pageUrl = `${siteConfig.url}/tools/receipt-generator`;

  return (
    <ToolPageLayout>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Tools", url: `${siteConfig.url}/tools` },
          { name: "Receipt Generator", url: pageUrl }
        ]}
      />
      <SoftwareApplicationJsonLd
        description={metadata.description as string}
        name="Receipt Generator"
        url={pageUrl}
      />
      <FAQJsonLd faqs={receiptFaqs} />
      <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
        <ol className="flex flex-wrap items-center gap-2">
          <li>
            <Link className="transition hover:text-slate-900" href="/">
              Home
            </Link>
          </li>
          <li aria-hidden="true">&gt;</li>
          <li>
            <Link className="transition hover:text-slate-900" href="/tools">
              Tools
            </Link>
          </li>
          <li aria-hidden="true">&gt;</li>
          <li className="font-medium text-slate-700">Receipt Generator</li>
        </ol>
      </nav>

      <ReceiptGeneratorWorkspace intro={<div className="max-w-6xl">
        <h1 className="page-title text-slate-950">
          Free Receipt Generator
        </h1>
        <p className="mt-3 reading-copy text-black">
          Create a payment receipt PDF. Record who paid, what they paid for, and how they paid.
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Receipt details save in this browser when storage is available. Export a backup from
          <strong> My receipts</strong> before clearing site data.
        </p>
      </div>}>

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          What goes on a payment receipt?
        </h2>
        <div className="mt-3 grid gap-3 lg:grid-cols-2 lg:gap-x-8">
          <p className="reading-copy text-black">
            Use a unique receipt number and the date the money arrived. Include your business
            details, who paid, what they paid for, the amount, and the payment method. Add the
            original invoice number when the receipt settles an invoice.
          </p>
          <p className="reading-copy text-black">
            A receipt confirms payment. Use the{" "}
            <Link className="underline underline-offset-4" href="/tools/invoice-generator">invoice generator</Link>{" "}
            to request payment. Preview your receipt before sending and keep a copy. Confirm any
            SST or e-Invoice requirements before using the PDF as a tax document.
          </p>
        </div>
      </section>

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">Where are my receipts saved?</h2>
        <p className="mt-3 reading-copy text-black">
          Receipt details and logos stay in your browser. When storage is available, edits save on
          this device for up to 50 receipts. New receipt reuses your business details and logo.
        </p>
        <p className="mt-3 reading-copy text-black">
          Use <strong>My receipts</strong> to manage receipts or export a private backup before clearing site data or switching devices. Restore backup accepts a receipt backup file. Reset clears the current receipt and shared business details and logo, and keeps other receipts and the last used number. See the <Link className="underline underline-offset-4" href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </section>

      <RelatedGuideCard
        eyebrow="Invoice Guide"
        showTopBorder={false}
        slug="what-should-an-invoice-include-before-you-send-it"
      />

      <FAQSection eyebrow="" faqs={receiptFaqs} title="Receipt Generator FAQs" />

      <RelatedToolLinks tools={relatedTools} />
      </ReceiptGeneratorWorkspace>
    </ToolPageLayout>
  );
}
