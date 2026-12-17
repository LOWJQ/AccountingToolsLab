import { BreakEvenCalculator } from "@/components/calculators/BreakEvenCalculator";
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
  title: "Break-even Calculator | Calculate Break-even Units and Sales",
  description:
    "Use this free break-even calculator to calculate contribution margin, break-even units, and break-even sales from fixed costs, selling price, and variable cost.",
  path: "/tools/break-even-calculator"
});

const breakEvenFaqs = [
  {
    question: "What is break-even point?",
    answer:
      "Break-even point is the sales level where total revenue covers total costs, with no profit or loss."
  },
  {
    question: "How do you calculate break-even units?",
    answer:
      "Divide fixed costs by contribution margin per unit. Contribution margin is selling price per unit minus variable cost per unit."
  },
  {
    question: "How do you calculate break-even sales?",
    answer:
      "Multiply break-even units by the selling price per unit to estimate break-even sales revenue."
  },
  {
    question: "What is contribution margin?",
    answer:
      "Contribution margin is the amount each unit contributes toward covering fixed costs and then profit."
  },
  {
    question: "Does breaking even mean making a profit?",
    answer:
      "No. Breaking even means revenue covers costs. Profit starts after sales move above the break-even point."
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
    href: "/tools/sst-calculator-malaysia",
    label: "SST Calculator Malaysia"
  },
  {
    href: "/tools",
    label: "All Tools"
  }
];

export default function BreakEvenCalculatorPage() {
  const pageUrl = `${siteConfig.url}/tools/break-even-calculator`;

  return (
    <ToolPageLayout>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Tools", url: `${siteConfig.url}/tools` },
          { name: "Break-even Calculator", url: pageUrl }
        ]}
      />
      <SoftwareApplicationJsonLd
        description={metadata.description as string}
        name="Break-even Calculator"
        url={pageUrl}
      />
      <FAQJsonLd faqs={breakEvenFaqs} />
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
          <li className="font-medium text-slate-700">Break-even Calculator</li>
        </ol>
      </nav>

      <div className="max-w-5xl">
        <h1 className="page-title text-slate-950">
          Break-even Calculator
        </h1>
        <p className="mt-3 reading-copy text-black">
          Calculate how many units or how much sales revenue a business needs to cover its fixed
          and variable costs.
        </p>
      </div>
      <BreakEvenCalculator />

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          How do you calculate the break-even point?
        </h2>
        <p className="mt-3 reading-copy text-black">
          Subtract variable cost per unit from selling price per unit to get the contribution
          margin. Divide fixed costs by that margin to find the break-even units. Multiply those
          units by the selling price to estimate break-even sales.
        </p>
        <p className="mt-3 reading-copy text-black">
          If you sell whole units, use the minimum whole-unit result. Recalculate if your selling
          price, unit cost, or fixed costs change. You cannot cover fixed costs at the entered price
          if the contribution margin is zero or negative.
        </p>
      </section>

      <RelatedGuideCard eyebrow="Break-even guide" slug="fixed-vs-variable-costs" />

      <FAQSection eyebrow="" faqs={breakEvenFaqs} title="Break-even Calculator FAQs" />

      <RelatedToolLinks tools={relatedTools} />

    </ToolPageLayout>
  );
}
