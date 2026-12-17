import { DepreciationCalculator } from "@/components/calculators/DepreciationCalculator";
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
  title: "Depreciation Calculator | Straight-Line Depreciation",
  description:
    "Use this free depreciation calculator to calculate straight-line depreciation expense from asset cost, salvage value, and useful life.",
  path: "/tools/depreciation-calculator"
});

const depreciationFaqs = [
  {
    question: "What is depreciation?",
    answer:
      "Depreciation is the process of spreading an asset's cost over the years it is expected to be used."
  },
  {
    question: "What is straight-line depreciation?",
    answer:
      "Straight-line depreciation records the same depreciation expense each year over an asset's useful life."
  },
  {
    question: "How do you calculate annual depreciation?",
    answer:
      "Subtract salvage value from asset cost, then divide the result by the useful life in years."
  },
  {
    question: "What is salvage value?",
    answer: "Salvage value is the estimated value of the asset at the end of its useful life."
  },
  {
    question: "What is useful life?",
    answer:
      "Useful life is the number of years an asset is expected to provide value to the business."
  }
];

const relatedTools = [
  {
    href: "/tools/prepayment-schedule-generator",
    label: "Prepayment Schedule Generator"
  },
  {
    href: "/tools/trial-balance-calculator",
    label: "Trial Balance Calculator"
  },
  {
    href: "/tools/accounting-equation-calculator",
    label: "Accounting Equation Calculator"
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

export default function DepreciationCalculatorPage() {
  const pageUrl = `${siteConfig.url}/tools/depreciation-calculator`;

  return (
    <ToolPageLayout>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Tools", url: `${siteConfig.url}/tools` },
          { name: "Depreciation Calculator", url: pageUrl }
        ]}
      />
      <SoftwareApplicationJsonLd
        description={metadata.description as string}
        name="Depreciation Calculator"
        url={pageUrl}
      />
      <FAQJsonLd faqs={depreciationFaqs} />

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
          <li className="font-medium text-slate-700">Depreciation Calculator</li>
        </ol>
      </nav>

      <div className="max-w-5xl">
        <h1 className="page-title text-slate-950">
          Depreciation Calculator
        </h1>
        <p className="mt-3 reading-copy text-black">
          Calculate straight-line depreciation from asset cost, salvage value, and useful life.
        </p>
      </div>

      <DepreciationCalculator />

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          How do you calculate straight-line depreciation?
        </h2>
        <p className="mt-3 reading-copy text-black">
          Annual straight-line depreciation = (asset cost − salvage value) ÷ useful life in years.
          Subtract accumulated depreciation from the asset cost to get book value.
        </p>
        <p className="mt-3 reading-copy text-black">
          Useful life and salvage value are estimates. Review both when the expected use or disposal
          value of an asset changes.
        </p>
      </section>

      <RelatedGuideCard eyebrow="Depreciation guide" slug="straight-line-depreciation-explained" />

      <FAQSection eyebrow="" faqs={depreciationFaqs} title="Depreciation Calculator FAQs" />

      <RelatedToolLinks tools={relatedTools} />
    </ToolPageLayout>
  );
}
