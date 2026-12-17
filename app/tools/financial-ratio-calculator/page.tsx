import { FinancialRatioCalculator } from "@/components/calculators/FinancialRatioCalculator";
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
  title: "Financial Ratio Calculator | Common Accounting Ratios",
  description:
    "Use this free financial ratio calculator to calculate current ratio, debt-to-equity ratio, profit margins, and return on assets.",
  path: "/tools/financial-ratio-calculator"
});

const financialRatioFaqs = [
  {
    question: "What is a financial ratio?",
    answer:
      "A financial ratio compares two numbers from financial statements to help understand performance, position, or risk."
  },
  {
    question: "What does the current ratio show?",
    answer:
      "The current ratio compares current assets with current liabilities to help review short-term liquidity."
  },
  {
    question: "What does the debt-to-equity ratio show?",
    answer:
      "The debt-to-equity ratio compares total liabilities with total equity to show how much financing comes from debt."
  },
  {
    question: "What is a good profit margin?",
    answer:
      "A good profit margin depends on the industry, business model, and time period being compared."
  },
  {
    question: "Why do financial ratios need context?",
    answer:
      "Ratios are more useful when compared with prior periods, similar businesses, or a clear business goal."
  }
];

const relatedTools = [
  {
    href: "/tools/invoice-generator",
    label: "Create a PDF Invoice"
  },
  {
    href: "/tools/cash-flow-calculator",
    label: "Cash Flow Calculator"
  },
  {
    href: "/tools/break-even-calculator",
    label: "Break-even Calculator"
  },
  {
    href: "/tools/trial-balance-calculator",
    label: "Trial Balance Calculator"
  },
  {
    href: "/tools",
    label: "All Tools"
  }
];

export default function FinancialRatioCalculatorPage() {
  const pageUrl = `${siteConfig.url}/tools/financial-ratio-calculator`;

  return (
    <ToolPageLayout>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Tools", url: `${siteConfig.url}/tools` },
          { name: "Financial Ratio Calculator", url: pageUrl }
        ]}
      />
      <SoftwareApplicationJsonLd
        description={metadata.description as string}
        name="Financial Ratio Calculator"
        url={pageUrl}
      />
      <FAQJsonLd faqs={financialRatioFaqs} />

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
          <li className="font-medium text-slate-700">Financial Ratio Calculator</li>
        </ol>
      </nav>

      <div className="max-w-5xl">
        <h1 className="page-title text-slate-950">
          Financial Ratio Calculator
        </h1>
        <p className="mt-3 reading-copy text-black">
          Calculate common financial ratios for beginner accounting, business review, and
          homework checks.
        </p>
      </div>

      <FinancialRatioCalculator />

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          How do you read a financial ratio?
        </h2>
        <p className="mt-3 reading-copy text-black">
          The current ratio compares current assets with current liabilities. Debt-to-equity
          compares total liabilities with equity. Profit margin shows how much profit remains
          relative to revenue.
        </p>
        <p className="mt-3 reading-copy text-black">
          Compare the same ratio across periods or similar businesses. A positive profit margin
          alone tells you little about how quickly the business can pay its bills.
        </p>
      </section>

      <RelatedGuideCard eyebrow="Financial ratio guide" slug="what-is-a-good-financial-ratio" />

      <FAQSection
        eyebrow=""
        faqs={financialRatioFaqs}
        title="Financial Ratio Calculator FAQs"
      />

      <RelatedToolLinks tools={relatedTools} />
    </ToolPageLayout>
  );
}
