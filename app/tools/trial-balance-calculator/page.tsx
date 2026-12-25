import { TrialBalanceCalculator } from "@/components/calculators/TrialBalanceCalculator";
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
  title: "Free Trial Balance Calculator | Trial Balance Generator",
  description:
    "Use this free trial balance calculator to total debit and credit balances, generate a simple trial balance worksheet, and find the difference instantly.",
  path: "/tools/trial-balance-calculator"
});

const trialBalanceFaqs = [
  {
    question: "What is a trial balance calculator?",
    answer:
      "A trial balance calculator helps total debit and credit balances in an accounting worksheet so you can quickly see whether the trial balance is balanced."
  },
  {
    question: "Can I use this as a trial balance generator?",
    answer:
      "Yes. Enter account names and debit or credit balances, then the tool generates a simple trial balance layout with total debits, total credits, the difference, and a balanced or unbalanced status."
  },
  {
    question: "How do I calculate trial balance in accounting?",
    answer:
      "List each ledger account balance, place each amount in either the debit or credit column, add the debit column, add the credit column, and compare the totals. A trial balance is balanced when total debits equal total credits."
  },
  {
    question: "Why might a trial balance not balance?",
    answer:
      "A trial balance may not balance because of missing entries, wrong-side posting, duplicated amounts, typing mistakes, or balances taken from different periods."
  },
  {
    question: "Does a balanced trial balance mean there are no errors?",
    answer:
      "No. A balanced trial balance means total debit and credit amounts agree, but classification mistakes, omitted explanations, or posting errors can still exist."
  },
  {
    question: "What is the difference between debit and credit in a trial balance?",
    answer:
      "Debit and credit are the two sides used to record account balances. In a trial balance, each account amount is placed on one side so the totals can be checked against each other."
  },
  {
    question: "When should I use a trial balance calculator?",
    answer:
      "Use a trial balance calculator before preparing financial statements, after posting ledger balances, or whenever you want to review whether your debit and credit totals agree."
  }
];

const relatedTools = [
  {
    href: "/tools/prepayment-schedule-generator",
    label: "Prepayment Schedule Generator"
  },
  {
    href: "/tools/invoice-generator",
    label: "Invoice Generator"
  },
  {
    href: "/tools/financial-ratio-calculator",
    label: "Financial Ratio Calculator"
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

export default function TrialBalanceCalculatorPage() {
  const pageUrl = `${siteConfig.url}/tools/trial-balance-calculator`;

  return (
    <ToolPageLayout>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Tools", url: `${siteConfig.url}/tools` },
          { name: "Trial Balance Calculator", url: pageUrl }
        ]}
      />
      <SoftwareApplicationJsonLd
        description={metadata.description as string}
        name="Trial Balance Calculator"
        url={pageUrl}
      />
      <FAQJsonLd faqs={trialBalanceFaqs} />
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
          <li className="font-medium text-slate-700">Trial Balance Calculator</li>
        </ol>
      </nav>

      <div className="max-w-5xl">
        <h1 className="page-title text-slate-950">
          Free Trial Balance Calculator
        </h1>
        <p className="mt-3 reading-copy text-black">
          Enter account balances in the debit or credit column to generate a clean trial balance
          worksheet layout, total both sides, and check whether the trial balance is balanced.
        </p>
      </div>
      <TrialBalanceCalculator />

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          How do you calculate a trial balance?
        </h2>
        <p className="mt-3 reading-copy text-black">
          Enter each ledger balance once, on its debit or credit side. Compare the column totals. If
          they differ, check for missing balances, duplicates, or amounts entered on the wrong side.
          A difference divisible by 9 can be a clue that two digits were swapped. See{" "}
          <Link className="underline underline-offset-4" href="/guides/why-trial-balance-not-balancing">
            why a trial balance may not balance
          </Link>{" "}
          for worked checks.
        </p>
        <p className="mt-3 reading-copy text-black">
          Equal totals can still hide omitted transactions, reversed entries, or postings to the
          wrong account. Review the underlying ledger before preparing financial statements. See{" "}
          <Link className="underline underline-offset-4" href="/guides/trial-balance">
            how to prepare a trial balance
          </Link>{" "}
          for a complete example.
        </p>
      </section>

      <RelatedGuideCard eyebrow="Trial balance guide" slug="errors-not-revealed-by-a-trial-balance" />

      <FAQSection eyebrow="" faqs={trialBalanceFaqs} title="Trial Balance Calculator FAQs" />

      <RelatedToolLinks tools={relatedTools} />
    </ToolPageLayout>
  );
}
