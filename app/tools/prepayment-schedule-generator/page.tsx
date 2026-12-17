import Link from "next/link";
import { PrepaymentScheduleGenerator } from "@/components/calculators/PrepaymentScheduleGenerator";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { FAQJsonLd } from "@/components/seo/FAQJsonLd";
import { SoftwareApplicationJsonLd } from "@/components/seo/SoftwareApplicationJsonLd";
import { FAQSection } from "@/components/tools/FAQSection";
import { RelatedToolLinks } from "@/components/tools/RelatedToolLinks";
import { ToolPageLayout } from "@/components/tools/ToolPageLayout";
import { toolLink } from "@/lib/data/tools";
import { createMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/seo/site";

export const metadata = createMetadata({
  title: "Free Prepayment Schedule Generator | Prepaid Expense Calculator",
  description: "Generate a monthly prepaid expense schedule for insurance, rent or subscriptions. Calculate partial months, remaining balances and journal entries. Free CSV download.",
  path: "/tools/prepayment-schedule-generator"
});

const faqs = [
  {
    question: "How are partial months calculated?",
    answer: "The default monthly method gives each full calendar month equal weight. A partial month has a weight of covered days divided by the days in that month. The prepaid amount is allocated across these weights. Both the start and end dates are included."
  },
  {
    question: "What is the difference between monthly and daily allocation?",
    answer: "Monthly allocation gives full months equal charges before rounding. Daily allocation divides the amount by the total covered days, then charges each month for its covered days. Daily charges can differ between months of different lengths. Choose the method that matches your accounting policy under Calculation options."
  },
  {
    question: "Can a prepayment schedule cross financial years?",
    answer: "Yes. The schedule covers every month between your coverage dates, including across year ends and leap years. Download the CSV to review the monthly charges and closing prepaid balance for your reporting period."
  },
  {
    question: "Why can monthly amounts differ by one cent?",
    answer: "The tool rounds cumulative allocations to two decimal places and calculates each month's expense from the change. This distributes rounding differences, keeps expenses non-negative and ensures the total equals the original prepayment with a final balance of zero."
  },
  {
    question: "What journal entries does the schedule support?",
    answer: "When payment is made, debit Prepaid expense and credit Bank for the prepaid amount. For each covered period, debit the relevant expense account and credit Prepaid expense for the expense shown in the schedule. The CSV includes the period-end recognition dates and generic account names, which you can replace with your own accounts."
  }
];

const relatedTools = [
  toolLink("depreciation-calculator"), toolLink("journal-entry-checker"),
  toolLink("trial-balance-calculator"), toolLink("cash-flow-calculator"),
  { href: "/tools", label: "All Tools" }
];

export default function PrepaymentScheduleGeneratorPage() {
  const pageUrl = `${siteConfig.url}/tools/prepayment-schedule-generator`;
  return <ToolPageLayout>
    <BreadcrumbJsonLd items={[
      { name: "Home", url: siteConfig.url },
      { name: "Tools", url: `${siteConfig.url}/tools` },
      { name: "Prepayment Schedule Generator", url: pageUrl }
    ]} />
    <SoftwareApplicationJsonLd name="Prepayment Schedule Generator" description={metadata.description as string} url={pageUrl} />
    <FAQJsonLd faqs={faqs} />
    <nav aria-label="Breadcrumb" className="text-sm text-slate-500">
      <ol className="flex flex-wrap items-center gap-2">
        <li><Link className="transition hover:text-slate-900" href="/">Home</Link></li>
        <li aria-hidden="true">&gt;</li>
        <li><Link className="transition hover:text-slate-900" href="/tools">Tools</Link></li>
        <li aria-hidden="true">&gt;</li>
        <li className="font-medium text-slate-700">Prepayment Schedule Generator</li>
      </ol>
    </nav>
    <div>
      <h1 className="page-title text-slate-950">Prepayment Schedule Generator</h1>
      <p className="mt-3 reading-copy text-black">Spread prepaid insurance, rent or subscriptions across months. Calculate expenses and remaining balances, then download your schedule.</p>
    </div>
    <PrepaymentScheduleGenerator />
    <section className="border-t border-slate-200 pt-8">
      <h2 className="text-2xl font-semibold tracking-tight text-slate-950">How do you calculate prepaid expenses?</h2>
      <p className="mt-3 reading-copy text-black">For equal full months, divide the prepaid amount by the number of covered months. RM12,000 of prepaid insurance over 12 full months gives RM1,000 in expense each month. For partial months, compare monthly and daily allocation under <strong>Calculation options</strong> and use the method your accounting policy calls for.</p>
    </section>
    <FAQSection eyebrow="" faqs={faqs} title="Prepayment Schedule FAQs" />

    <RelatedToolLinks tools={relatedTools} />
  </ToolPageLayout>;
}
