import { InvoiceGeneratorWorkspace } from "@/components/invoice/InvoiceGeneratorWorkspace";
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
  title: "Free Invoice Generator Malaysia | Online PDF Invoice Maker",
  description:
    "Free online invoice generator for Malaysia. Create a PDF invoice with items, SST, discounts, and your logo. No sign-up needed.",
  ogImage: {
    url: "/og-invoice-generator-guide.jpg",
    width: 1200,
    height: 630,
    alt: "Free Invoice Generator and simple invoice guide preview by AccountingToolsLab"
  },
  path: "/tools/invoice-generator"
});

const invoiceFaqs = [
  {
    question: "Is this invoice generator free to use?",
    answer:
      "Yes. You can create and download a simple PDF invoice without signing up."
  },
  {
    question: "Can I add SST, tax, or a discount?",
    answer:
      "Yes. You can add tax/SST and discounts when they apply to your invoice."
  },
  {
    question: "Can I add my logo and payment QR code?",
    answer:
      "Yes. You can upload a PNG or JPG business logo and an optional payment QR image."
  },
  {
    question: "Is the invoice I create official for tax filing?",
    answer:
      "This tool creates a simple PDF invoice for payment requests and record-keeping. It does not submit e-Invoices or replace official tax advice."
  },
  {
    question: "Can I save or edit my invoice later?",
    answer:
      "Yes. When browser storage is available, your edits are saved automatically. Open My invoices to find saved invoices. Business details, logos, and payment QR images are saved separately and reused. These stay in this browser on this device, without automatic syncing to other devices."
  }
];

const relatedTools = [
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
  },
  {
    href: "/tools",
    label: "All Tools"
  }
];

const softwareApplicationDescription =
  "Use a free online invoice generator for Malaysia to create simple PDF invoices with business details, line items, SST or tax, discounts, payment information, notes, and PDF download.";

export default function InvoiceGeneratorPage() {
  const pageUrl = `${siteConfig.url}/tools/invoice-generator`;

  return (
    <ToolPageLayout>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Tools", url: `${siteConfig.url}/tools` },
          { name: "Free Online Invoice Generator Malaysia", url: pageUrl }
        ]}
      />
      <SoftwareApplicationJsonLd
        applicationCategory="BusinessApplication"
        description={softwareApplicationDescription}
        name="Free Online Invoice Generator Malaysia"
        priceCurrency="MYR"
        url={pageUrl}
      />
      <FAQJsonLd faqs={invoiceFaqs} />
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
          <li className="font-medium text-slate-700">Invoice Generator</li>
        </ol>
      </nav>

      <InvoiceGeneratorWorkspace intro={<div className="max-w-5xl">
        <h1 className="page-title text-slate-950">
          Free Online Invoice Generator Malaysia
        </h1>
        <p className="mt-3 reading-copy text-black">
          Create and download a PDF invoice with optional SST, discounts and payment details.
        </p>
        <p className="mt-2 text-sm leading-6 text-slate-600">
          Invoice details save in this browser when storage is available. For LHDN e-Invoicing,
          use MyInvois or compatible software.
        </p>
      </div>}>

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          What should an invoice include?
        </h2>
        <p className="mt-3 reading-copy text-black">
          Include your business and customer details, a unique invoice number, issue and due dates,
          item quantities and prices, the total, and payment instructions. Add a separate tax line
          where applicable, then preview the PDF before sending.
        </p>
        <p className="mt-3 reading-copy text-black">
          The PDF is created in your browser. Invoice details and uploaded images stay on this
          device. See the guide below for an example invoice and field-by-field checklist.
        </p>
      </section>

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          Where are my invoice details saved?
        </h2>
        <p className="mt-3 reading-copy text-black">
          When browser storage is available, edits save on this device. New invoice reuses your
          saved business details, logo, payment instructions, and QR image.
        </p>
        <p className="mt-3 reading-copy text-black">
          Manage or export drafts in <strong>My invoices</strong>. Reset clears the current invoice and shared business details, including images, and keeps other saved invoices and the last used number. Clearing site data removes local records.
        </p>
        <p className="mt-3 reading-copy text-black">
          Export a backup before clearing site data or switching devices. It can include your invoice records, business details, and images. Keep it private. See the <Link className="underline underline-offset-4" href="/privacy-policy">Privacy Policy</Link>.
        </p>
      </section>

      <RelatedGuideCard eyebrow="Invoice guide" slug="what-should-an-invoice-include-before-you-send-it" />

      <FAQSection eyebrow="" faqs={invoiceFaqs} title="Invoice Generator FAQs" />

      <RelatedToolLinks tools={relatedTools} />
      </InvoiceGeneratorWorkspace>
    </ToolPageLayout>
  );
}
