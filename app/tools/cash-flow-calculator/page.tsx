import { CashFlowCalculator } from "@/components/calculators/CashFlowCalculator";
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
  title: "Cash Flow Calculator | Calculate Net Cash Flow",
  description:
    "Use this free cash flow calculator to calculate net cash flow and ending cash balance from cash inflows, cash outflows, and beginning cash.",
  path: "/tools/cash-flow-calculator"
});

const cashFlowFaqs = [
  {
    question: "What is cash flow?",
    answer:
      "Cash flow is the movement of cash into and out of a business during a period. It focuses on actual cash received and cash paid, not just accounting profit."
  },
  {
    question: "How do you calculate net cash flow?",
    answer:
      "Subtract cash outflows from cash inflows. The result is net cash flow for the period."
  },
  {
    question: "What is ending cash balance?",
    answer:
      "Ending cash balance is the cash left after adding net cash flow to the beginning cash balance."
  },
  {
    question: "Is cash flow the same as profit?",
    answer:
      "No. Profit is based on income and expenses, while cash flow focuses on cash received and cash paid."
  },
  {
    question: "Why can cash flow be negative?",
    answer:
      "Cash flow can be negative when cash outflows are higher than cash inflows during the period. This can happen even if a business is making sales but has not collected the cash yet."
  },
  {
    question: "When should I use this cash flow calculator?",
    answer:
      "Use it when reviewing monthly cash movement, comparing expected inflows and outflows, or checking whether available cash is enough for upcoming payments."
  }
];

const relatedTools = [
  {
    href: "/tools/bank-reconciliation",
    label: "Bank Reconciliation Matcher"
  },
  {
    href: "/tools/invoice-generator",
    label: "Create a PDF Invoice"
  },
  {
    href: "/tools/sst-calculator-malaysia",
    label: "SST Calculator Malaysia"
  },
  {
    href: "/tools/break-even-calculator",
    label: "Break-even Calculator"
  },
  {
    href: "/tools",
    label: "All Tools"
  }
];

export default function CashFlowCalculatorPage() {
  const pageUrl = `${siteConfig.url}/tools/cash-flow-calculator`;

  return (
    <ToolPageLayout>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Tools", url: `${siteConfig.url}/tools` },
          { name: "Cash Flow Calculator", url: pageUrl }
        ]}
      />
      <SoftwareApplicationJsonLd
        description={metadata.description as string}
        name="Cash Flow Calculator"
        url={pageUrl}
      />
      <FAQJsonLd faqs={cashFlowFaqs} />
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
          <li className="font-medium text-slate-700">Cash Flow Calculator</li>
        </ol>
      </nav>

      <div className="max-w-5xl">
        <h1 className="page-title text-slate-950">
          Cash Flow Calculator
        </h1>
        <p className="mt-3 reading-copy text-black">
          Calculate net cash flow and ending cash balance from beginning cash, cash inflows, and
          cash outflows.
        </p>
      </div>
      <CashFlowCalculator />

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          How do you calculate net cash flow?
        </h2>
        <p className="mt-3 reading-copy text-black">
          Net cash flow is cash received minus cash paid. Add that result to the opening cash
          balance to get the closing balance. Use the same period for collections and payments.
        </p>
        <p className="mt-3 reading-copy text-black">
          Count customer payments when the cash arrives. An unpaid invoice can contribute to profit
          before it contributes to cash flow.
        </p>
      </section>

      <RelatedGuideCard eyebrow="Cash flow guide" slug="profitable-but-no-cash" />

      <FAQSection eyebrow="" faqs={cashFlowFaqs} title="Cash Flow Calculator FAQs" />

      <RelatedToolLinks tools={relatedTools} />

    </ToolPageLayout>
  );
}
