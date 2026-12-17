import { AccountingEquationCalculator } from "@/components/calculators/AccountingEquationCalculator";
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
  title: "Accounting Equation Calculator | Assets and Equity",
  description:
    "Use this free accounting equation calculator to solve for assets, liabilities, or equity using Assets = Liabilities + Equity.",
  path: "/tools/accounting-equation-calculator"
});

const accountingEquationFaqs = [
  {
    question: "What is the accounting equation?",
    answer:
      "The accounting equation is Assets = Liabilities + Equity. It shows how a business's resources are financed."
  },
  {
    question: "How do you calculate assets?",
    answer: "Add liabilities and equity together. Assets = Liabilities + Equity."
  },
  {
    question: "How do you calculate liabilities?",
    answer: "Subtract equity from assets. Liabilities = Assets - Equity."
  },
  {
    question: "How do you calculate equity?",
    answer: "Subtract liabilities from assets. Equity = Assets - Liabilities."
  },
  {
    question: "Why must the accounting equation balance?",
    answer:
      "It balances because every business resource is funded either by amounts owed to others or by the owner's claim."
  }
];

const relatedTools = [
  {
    href: "/tools/trial-balance-calculator",
    label: "Trial Balance Calculator"
  },
  {
    href: "/tools/cash-flow-calculator",
    label: "Cash Flow Calculator"
  },
  {
    href: "/tools/invoice-generator",
    label: "Create a PDF Invoice"
  },
  {
    href: "/tools",
    label: "All Tools"
  }
];

export default function AccountingEquationCalculatorPage() {
  const pageUrl = `${siteConfig.url}/tools/accounting-equation-calculator`;

  return (
    <ToolPageLayout>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Tools", url: `${siteConfig.url}/tools` },
          { name: "Accounting Equation Calculator", url: pageUrl }
        ]}
      />
      <SoftwareApplicationJsonLd
        description={metadata.description as string}
        name="Accounting Equation Calculator"
        url={pageUrl}
      />
      <FAQJsonLd faqs={accountingEquationFaqs} />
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
          <li className="font-medium text-slate-700">Accounting Equation Calculator</li>
        </ol>
      </nav>

      <div className="max-w-5xl">
        <h1 className="page-title text-slate-950">
          Accounting Equation Calculator
        </h1>
        <p className="mt-3 reading-copy text-black">
          Solve for assets, liabilities, or equity using the basic accounting equation: Assets =
          Liabilities + Equity.
        </p>
      </div>

      <AccountingEquationCalculator />

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          How do you use the accounting equation?
        </h2>
        <p className="mt-3 reading-copy text-black">
          Assets = Liabilities + Equity. Select the figure you need and enter the other two. To
          calculate liabilities, subtract equity from assets. To calculate equity, subtract
          liabilities from assets.
        </p>
        <p className="mt-3 reading-copy text-black">
          Use figures from the same date. A balanced equation can still include an amount posted to
          the wrong account.
        </p>
      </section>

      <RelatedGuideCard eyebrow="Accounting basics guide" slug="debit-vs-credit" />

      <FAQSection
        eyebrow=""
        faqs={accountingEquationFaqs}
        title="Accounting Equation Calculator FAQs"
      />

      <RelatedToolLinks tools={relatedTools} />

    </ToolPageLayout>
  );
}
