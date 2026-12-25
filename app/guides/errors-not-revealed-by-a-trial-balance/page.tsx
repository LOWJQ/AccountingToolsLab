import Link from "next/link";
import type { ReactNode } from "react";
import { GuideMeta } from "@/components/guides/GuideMeta";
import { GuideMobileContents, GuideTableOfContents } from "@/components/guides/GuideTableOfContents";
import { ArticleJsonLd } from "@/components/seo/ArticleJsonLd";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { guideBySlug, guideLink } from "@/lib/data/guides";
import { createGuideMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/seo/site";

const guide = guideBySlug("errors-not-revealed-by-a-trial-balance");
const pageTitle = guide.title;
const imagePath = "/guides/trial-balance-correction.png";

export const metadata = createGuideMetadata({
  slug: guide.slug,
  title: pageTitle,
  description: guide.description
});

function incorrect(value: string) {
  return <strong>{value}</strong>;
}

const errors = [
  {
    id: "omission",
    name: "1. Error of Complete Omission",
    summary: "This happens when you forget to record an entire transaction.",
    example: "For example, your business receives a RM1,200 supplier invoice but never records it.",
    entries: [
      ["Debit Purchases: RM1,200", incorrect("No entry recorded")],
      ["Credit Accounts Payable: RM1,200", incorrect("No entry recorded")]
    ],
    why: "Both sides are missing the same amount."
  },
  {
    id: "commission",
    name: "2. Error of Commission",
    summary: "This happens when you record a transaction in the wrong account of the same type.",
    example: "For example, a RM200 electricity bill paid in cash is recorded as a telephone expense.",
    entries: [
      ["Debit Electricity Expense: RM200", <>Debit <strong>Telephone Expense</strong>: RM200</>],
      ["Credit Cash: RM200", "Credit Cash: RM200"]
    ],
    why: "The wrong expense account is used, but the debit and credit amounts are still equal."
  },
  {
    id: "principle",
    name: "3. Error of Principle",
    summary: "This happens when you record a transaction in the wrong type of account.",
    example: "For example, a RM5,000 laptop that should be recorded as an asset is recorded as an expense.",
    entries: [
      ["Debit Equipment: RM5,000", <>Debit <strong>Office Expenses</strong>: RM5,000</>],
      ["Credit Cash: RM5,000", "Credit Cash: RM5,000"]
    ],
    why: "The debit amount is correct, but it belongs to a different type of account."
  },
  {
    id: "original-entry",
    name: "4. Error of Original Entry",
    summary: "This happens when you record the wrong amount on both sides of a transaction.",
    example: "For example, a RM940 sales invoice is recorded as RM490.",
    entries: [
      ["Debit Accounts Receivable: RM940", <>Debit Accounts Receivable: <strong>RM490</strong></>],
      ["Credit Sales Revenue: RM940", <>Credit Sales Revenue: <strong>RM490</strong></>]
    ],
    why: "Both sides use the same wrong amount."
  },
  {
    id: "reversal",
    name: "5. Error of Complete Reversal",
    summary: "This happens when you swap the debit and credit sides of a transaction.",
    example: "For example, a RM300 cash sale is recorded backwards.",
    entries: [
      ["Debit Cash: RM300", <><strong>Credit</strong> Cash: RM300</>],
      ["Credit Sales Revenue: RM300", <><strong>Debit</strong> Sales Revenue: RM300</>]
    ],
    why: "The entries are reversed, but total debits still equal total credits."
  },
  {
    id: "compensating",
    name: "6. Compensating Errors",
    summary: "This happens when two separate errors cancel each other out.",
    example: "For example, two account balances are copied incorrectly into a trial balance.",
    entries: [
      ["Rent Expense", "RM500", incorrect("RM400")],
      ["Utilities Expense", "RM200", incorrect("RM300")],
      ["Total", "RM700", "RM700"]
    ],
    why: "One amount is RM100 too low and the other is RM100 too high. The total does not change."
  }
];

const tableOfContents = [
  ...errors.map(({ id, name }) => ({ label: name, href: `#${id}` })),
  { label: "Worked Example", href: "#example" },
  { label: "How to Find These Errors", href: "#how-to-check" },
  { label: "Sources", href: "#sources" }
];

const sources = [
  {
    label: "ACCA: Suspense Accounts and Error Correction",
    href: "https://www.accaglobal.com/gb/en/student/exam-support-resources/foundation-level-study-resources/ffa/ffa-technical-articles/suspense-accounts-error-correction.html"
  },
  {
    label: "OpenStax: Prepare a Trial Balance",
    href: "https://openstax.org/books/principles-financial-accounting/pages/3-6-prepare-a-trial-balance"
  }
];

const sidebarGuides = [
  guideLink("why-trial-balance-not-balancing"),
  guideLink("debit-vs-credit"),
  guideLink("journal-entries-for-beginners")
];

function EntryTable({ headers, rows }: { headers: string[]; rows: ReactNode[][] }) {
  const hasAccounts = headers.length === 3;
  const cell = "px-2 py-3 align-top sm:px-4";
  const amount = "text-right tabular-nums";
  return (
    <div className="mt-5 rounded-lg border border-slate-200">
      <table className="w-full table-fixed text-left text-sm leading-6 text-slate-950 [&_strong]:text-rose-800">
        <thead className="bg-slate-50">
          <tr>
            {headers.map((header, index) => (
              <th
                className={`${cell} ${hasAccounts && index ? amount : ""} ${hasAccounts && !index ? "w-2/5" : ""}`}
                key={header}
                scope="col"
              >
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map((row, index) => (
            <tr key={index} className={hasAccounts && index === rows.length - 1 ? "font-semibold" : ""}>
              {row.map((value, column) => hasAccounts && column === 0 ? (
                <th key={column} className={`${cell} font-medium`} scope="row">{value}</th>
              ) : (
                <td key={column} className={`${cell} ${hasAccounts ? amount : ""}`}>{value}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SectionHeading({
  children,
  id
}: {
  children: string;
  id: string;
}) {
  return (
    <header id={id} className="scroll-mt-28">
      <h2 className="section-title text-slate-950">
        {children}
      </h2>
    </header>
  );
}

export default function ErrorsNotRevealedByTrialBalanceGuidePage() {
  const pageUrl = `${siteConfig.url}${guide.href}`;

  return (
    <div className="bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Guides", url: `${siteConfig.url}/guides` },
          { name: pageTitle, url: pageUrl }
        ]}
      />
      <ArticleJsonLd description={guide.description} slug={guide.slug} image={`${siteConfig.url}${imagePath}`} />

      <main id="main-content" tabIndex={-1} className="page-frame py-8 sm:py-12">
        <nav aria-label="Breadcrumb" className="text-sm text-slate-950">
          <ol className="flex flex-wrap items-center gap-2">
            <li>
              <Link className="transition hover:text-slate-900" href="/">
                Home
              </Link>
            </li>
            <li aria-hidden="true">&gt;</li>
            <li>
              <Link className="transition hover:text-slate-900" href="/guides">
                Guides
              </Link>
            </li>
            <li aria-hidden="true">&gt;</li>
            <li className="font-medium text-slate-950">{pageTitle}</li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <article className="guide-article min-w-0">
            <header>
              <h1 className="mt-4 article-title text-slate-950">
                {pageTitle}
              </h1>
              <p className="reading-copy mt-5 text-slate-950 sm:text-lg sm:leading-7">
                A balanced trial balance does not mean your accounts are correct. It only shows that
                total debits equal total credits.
              </p>
              <p className="reading-copy mt-4 text-slate-950">
                Here are six common accounting errors that can go unnoticed even when your trial balance is balanced.
                For the basics, see{" "}
                <Link className="font-semibold underline underline-offset-4" href="/guides/trial-balance">
                  What Is a Trial Balance?
                </Link>
              </p>
              <GuideMeta slug={guide.slug} />
            </header>

            <GuideMobileContents items={tableOfContents} />

            {errors.map((error) => (
              <section className="mt-12" key={error.id}>
                <SectionHeading id={error.id}>{error.name}</SectionHeading>
                <p className="reading-copy mt-4 text-slate-950">{error.summary}</p>
                <p className="reading-copy mt-4 text-slate-950">{error.example}</p>
                <EntryTable
                  headers={error.id === "compensating"
                    ? ["Account", "Correct debit", "Recorded debit"]
                    : ["Correct entry", "Incorrect entry"]}
                  rows={error.entries}
                />
                <p className="reading-copy mt-4 text-slate-950">
                  <strong>Why it still balances:</strong> {error.why}
                </p>
              </section>
            ))}

            <section className="mt-12">
              <SectionHeading id="example">
                Worked Example: A Balanced Trial Balance Can Still Be Wrong
              </SectionHeading>
              <p className="reading-copy mt-4 text-slate-950">
                Imagine that a RM5,000 laptop was recorded as Office Expenses instead of Equipment.
              </p>
              <EntryTable
                headers={["Account", "Debit (RM)", "Credit (RM)"]}
                rows={[
                  ["Cash", "15,000", ""],
                  ["Equipment", incorrect("0"), ""],
                  ["Office Expenses", incorrect("9,000"), ""],
                  ["Accounts Payable", "", "4,000"],
                  ["Capital", "", "20,000"],
                  ["Total", "24,000", "24,000"]
                ]}
              />
              <p className="reading-copy mt-4 text-slate-950">
                The total debits and credits are equal, but the Equipment and Office Expenses balances are wrong.
              </p>
              <p className="reading-copy mt-4 text-slate-950">
                Move RM5,000 from Office Expenses to Equipment:
              </p>
              <table className="mt-4 w-full max-w-lg text-left text-sm leading-6 text-slate-950">
                <thead className="bg-slate-50">
                  <tr>
                    <th scope="col" className="px-2 py-2">Account</th>
                    <th scope="col" className="px-2 py-2 text-right">Before</th>
                    <th scope="col" className="px-2 py-2 text-right">After</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {[
                    ["Equipment", "RM0", "RM5,000"],
                    ["Office Expenses", "RM9,000", "RM4,000"]
                  ].map(([account, before, after]) => (
                    <tr key={account}>
                      <th scope="row" className="px-2 py-3 font-medium">{account}</th>
                      <td className="px-2 py-3 text-right font-semibold tabular-nums text-rose-800">{before}</td>
                      <td className="px-2 py-3 text-right font-semibold tabular-nums text-positive">{after}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <p className="reading-copy mt-4 text-slate-950">
                Both totals are still RM24,000. The accounts are now corrected without changing the trial balance totals.
              </p>
              <p className="reading-copy mt-4 text-slate-950">
                <Link className="font-semibold underline underline-offset-4" href="/tools/trial-balance-calculator">
                  Check the totals in our Trial Balance Calculator
                </Link>.
              </p>
            </section>

            <section className="mt-12">
              <SectionHeading id="how-to-check">How to Find These Errors</SectionHeading>
              <p className="reading-copy mt-4 text-slate-950">
                A trial balance alone cannot tell you whether every transaction was recorded correctly. To check further:
              </p>
              <ul className="reading-copy mt-2 list-disc pl-5 text-slate-950">
                <li>Compare entries with invoices and receipts.</li>
                <li>Check whether each transaction is recorded in the correct account.</li>
                <li>Review unusual account balances.</li>
                <li>Reconcile your bank records.</li>
              </ul>
              <p className="reading-copy mt-4 text-slate-950">
                If your trial balance does not balance, read{" "}
                <Link className="font-semibold underline underline-offset-4" href="/guides/why-trial-balance-not-balancing">
                  Why Is My Trial Balance Not Balancing?
                </Link>
              </p>
            </section>

            <section className="mt-12">
              <SectionHeading id="sources">Sources</SectionHeading>
              <ul className="mt-5 divide-y divide-slate-200 border-t border-slate-200">
                {sources.map((source) => (
                  <li className="py-3" key={source.href}>
                    <a className="font-semibold text-slate-950 underline underline-offset-4" href={source.href}>
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
              <p className="mt-5 text-sm leading-6 text-slate-600">
                This guide uses simplified examples for educational purposes.
              </p>
            </section>
          </article>

          <aside className="hidden lg:block">
            <div className="sticky top-24 space-y-8">
              <GuideTableOfContents items={tableOfContents} />

              <section>
                <p className="text-xs font-semibold uppercase tracking-wide text-slate-950">
                  Related guides
                </p>
                <div className="mt-4 grid gap-3">
                  {sidebarGuides.map((guide) => (
                    <Link
                      className="text-sm leading-6 text-blue-700 underline underline-offset-4 transition hover:text-blue-900"
                      href={guide.href}
                      key={guide.href}
                    >
                      {guide.label}
                    </Link>
                  ))}
                </div>
              </section>
            </div>
          </aside>
        </div>
      </main>
    </div>
  );
}
