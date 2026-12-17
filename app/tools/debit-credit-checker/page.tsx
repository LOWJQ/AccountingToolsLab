import { DebitCreditChecker } from "@/components/calculators/DebitCreditChecker";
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
  title: "Debit/Credit Checker | Know Whether to Debit or Credit",
  description:
    "Use this free debit and credit checker to find out whether to debit or credit an account based on the account type and whether it increases or decreases.",
  path: "/tools/debit-credit-checker"
});

const debitCreditFaqs = [
  {
    question: "What is a debit?",
    answer:
      "A debit is the left side of an accounting entry. It increases assets, expenses, and dividends or drawings."
  },
  {
    question: "What is a credit?",
    answer:
      "A credit is the right side of an accounting entry. It increases liabilities, equity, and revenue."
  },
  {
    question: "Do debits always increase accounts?",
    answer:
      "No. Debits increase some accounts and decrease others. It depends on the account type."
  },
  {
    question: "Which accounts increase with debits?",
    answer: "Assets, expenses, and dividends or drawings increase with debits."
  },
  {
    question: "Which accounts increase with credits?",
    answer: "Liabilities, equity, and revenue increase with credits."
  }
];

const relatedTools = [
  {
    href: "/tools/accounting-equation-calculator",
    label: "Accounting Equation Calculator"
  },
  {
    href: "/tools/trial-balance-calculator",
    label: "Trial Balance Calculator"
  },
  {
    href: "/tools/invoice-generator",
    label: "Create a PDF Invoice"
  },
  {
    href: "/tools/cash-flow-calculator",
    label: "Cash Flow Calculator"
  },
  {
    href: "/tools",
    label: "All Tools"
  }
];

export default function DebitCreditCheckerPage() {
  const pageUrl = `${siteConfig.url}/tools/debit-credit-checker`;

  return (
    <ToolPageLayout>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Tools", url: `${siteConfig.url}/tools` },
          { name: "Debit/Credit Checker", url: pageUrl }
        ]}
      />
      <SoftwareApplicationJsonLd
        description={metadata.description as string}
        name="Debit/Credit Checker"
        url={pageUrl}
      />
      <FAQJsonLd faqs={debitCreditFaqs} />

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
          <li className="font-medium text-slate-700">Debit/Credit Checker</li>
        </ol>
      </nav>

      <div className="max-w-5xl">
        <h1 className="page-title text-slate-950">
          Debit/Credit Checker
        </h1>
        <p className="mt-3 reading-copy text-black">
          Choose an account type and whether it increases or decreases to see whether you should
          debit or credit the account.
        </p>
      </div>

      <DebitCreditChecker />

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          Is it a debit or a credit?
        </h2>
        <p className="mt-3 reading-copy text-black">
          Debits increase assets, expenses, and drawings. Credits increase liabilities, equity, and
          revenue. Use the opposite side to record a decrease.
        </p>
        <p className="mt-3 reading-copy text-black">
          Use your own books as the reference. A bank statement records activity from the bank’s
          perspective, where your deposit is a liability for the bank.
        </p>
      </section>

      <RelatedGuideCard eyebrow="Debit and credit guide" slug="debit-vs-credit" />

      <FAQSection eyebrow="" faqs={debitCreditFaqs} title="Debit/Credit Checker FAQs" />

      <RelatedToolLinks tools={relatedTools} />
    </ToolPageLayout>
  );
}
