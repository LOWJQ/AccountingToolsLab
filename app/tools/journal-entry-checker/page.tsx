import { JournalEntryChecker } from "@/components/calculators/JournalEntryChecker";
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
  title: "Journal Entry Checker | Check Debits and Credits",
  description:
    "Use this free journal entry checker to total debits and credits, check whether a journal entry balances, and find the difference.",
  path: "/tools/journal-entry-checker"
});

const journalEntryFaqs = [
  {
    question: "What is a journal entry?",
    answer:
      "A journal entry records the debit and credit sides of a transaction before posting it to accounts."
  },
  {
    question: "How do I know if a journal entry balances?",
    answer: "A journal entry balances when total debit amounts equal total credit amounts."
  },
  {
    question: "Does a balanced journal entry mean it is correct?",
    answer:
      "No. A balanced journal entry means the totals match, but the account choices can still be wrong."
  },
  {
    question: "Can one line have both debit and credit?",
    answer:
      "For a clear basic journal entry, one line should normally have either a debit amount or a credit amount, not both."
  },
  {
    question: "Why must total debits equal total credits?",
    answer:
      "Double-entry accounting records equal value on both sides of an entry, so total debits should equal total credits."
  }
];

const relatedTools = [
  {
    href: "/tools/debit-credit-checker",
    label: "Debit/Credit Checker"
  },
  {
    href: "/tools/trial-balance-calculator",
    label: "Trial Balance Calculator"
  },
  {
    href: "/tools/prepayment-schedule-generator",
    label: "Prepayment Schedule Generator"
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

export default function JournalEntryCheckerPage() {
  const pageUrl = `${siteConfig.url}/tools/journal-entry-checker`;

  return (
    <ToolPageLayout>
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Tools", url: `${siteConfig.url}/tools` },
          { name: "Journal Entry Checker", url: pageUrl }
        ]}
      />
      <SoftwareApplicationJsonLd
        description={metadata.description as string}
        name="Journal Entry Checker"
        url={pageUrl}
      />
      <FAQJsonLd faqs={journalEntryFaqs} />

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
          <li className="font-medium text-slate-700">Journal Entry Checker</li>
        </ol>
      </nav>

      <div className="max-w-5xl">
        <h1 className="page-title text-slate-950">
          Journal Entry Checker
        </h1>
        <p className="mt-3 reading-copy text-black">
          Enter debit and credit lines to check whether total debits equal total credits in a basic
          journal entry.
        </p>
      </div>

      <JournalEntryChecker />

      <section className="border-t border-slate-200 pt-8">
        <h2 className="text-2xl font-semibold tracking-tight text-slate-950">
          How do you check a journal entry?
        </h2>
        <p className="mt-3 reading-copy text-black">
          Record each line on one side, then compare total debits with total credits. If the totals
          differ, check for a missing amount, a typo, or a line on the wrong side.
        </p>
        <p className="mt-3 reading-copy text-black">
          When totals agree, double-check the account choices. The checker compares amounts and
          cannot verify whether you chose the right accounts.
        </p>
      </section>

      <RelatedGuideCard eyebrow="Journal entry guide" slug="journal-entries-for-beginners" />

      <FAQSection eyebrow="" faqs={journalEntryFaqs} title="Journal Entry Checker FAQs" />

      <RelatedToolLinks tools={relatedTools} />
    </ToolPageLayout>
  );
}
