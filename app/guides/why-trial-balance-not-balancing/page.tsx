import Link from "next/link";
import { GuideMeta } from "@/components/guides/GuideMeta";
import { GuideMobileContents, GuideTableOfContents } from "@/components/guides/GuideTableOfContents";
import { ArticleJsonLd } from "@/components/seo/ArticleJsonLd";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { guideBySlug, guideLink } from "@/lib/data/guides";
import { createGuideMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/seo/site";

const guide = guideBySlug("why-trial-balance-not-balancing");
const pageTitle = guide.title;
const imagePath = "/guides/trial-balance-rent-correction.png";

export const metadata = createGuideMetadata({
  slug: guide.slug,
  title: pageTitle,
  description: guide.description
});

const headings = {
  "recast": "1. Recheck the totals",
  "match-balance": "2. Look for missing or duplicate balances",
  "divide-by-2": "3. Divide the difference by 2",
  "divide-by-9": "4. Divide the difference by 9",
  "systematic-search": "5. Check the ledger and journal entries",
  "example": "Worked Example: Finding an RM800 Difference",
  "suspense": "What if you still cannot find the error?",
  "sources": "Sources"
};

const tableOfContents = Object.entries(headings).map(([id, label]) => ({ label, href: `#${id}` }));

const sources = [
  {
    label: "OpenStax: Prepare a Trial Balance",
    href: "https://openstax.org/books/principles-financial-accounting/pages/3-6-prepare-a-trial-balance"
  },
  {
    label: "ACCA: Suspense Accounts and Error Correction",
    href: "https://www.accaglobal.com/gb/en/student/exam-support-resources/foundation-level-study-resources/ffa/ffa-technical-articles/suspense-accounts-error-correction.html"
  }
];

const sidebarGuides = [
  guideLink("errors-not-revealed-by-a-trial-balance"),
  guideLink("debit-vs-credit"),
  guideLink("journal-entries-for-beginners")
];

const balances = [
  ["Cash", "5,000", ""],
  ["Equipment", "1,500", ""],
  ["Rent Expense", "", "400"],
  ["Capital", "", "6,000"],
  ["Service Revenue", "", "900"],
  ["Total", "6,500", "7,300"]
];

function TrialBalanceTable() {
  const amount = "px-2 py-3 text-right tabular-nums sm:px-4";
  return (
    <div className="mt-5 rounded-lg border border-slate-200">
      <table className="w-full table-fixed text-left text-sm leading-6 text-slate-950">
        <thead className="bg-slate-50">
          <tr>
            <th scope="col" className="w-2/5 px-2 py-3 sm:px-4">Account</th>
            <th scope="col" className={amount}>Debit (RM)</th>
            <th scope="col" className={amount}>Credit (RM)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {balances.map(([account, debit, credit]) => (
            <tr key={account} className={account === "Total" ? "font-semibold" : ""}>
              <th scope="row" className="px-2 py-3 font-medium sm:px-4">{account}</th>
              <td className={amount}>{debit}</td>
              <td className={amount}>
                {account === "Rent Expense" ? <strong className="text-rose-800">{credit}</strong> : credit}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function SectionHeading({ id }: { id: keyof typeof headings }) {
  return (
    <header id={id} className="scroll-mt-28">
      <h2 className="section-title text-slate-950">{headings[id]}</h2>
    </header>
  );
}

export default function WhyTrialBalanceNotBalancingGuidePage() {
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
                A trial balance is unbalanced when total debits do not equal total credits. This can happen
                because of missing balances, incorrect amounts, duplicate balances on one side or figures
                entered in the wrong column.
              </p>
              <p className="reading-copy mt-4 text-slate-950">
                Before checking every transaction, calculate the difference. It can help you narrow down
                where the error might be.
              </p>
              <GuideMeta slug={guide.slug} />
            </header>

            <GuideMobileContents items={tableOfContents} />

            <section className="mt-12">
              <SectionHeading id="recast" />
              <p className="reading-copy mt-4 text-slate-950">
                Add up the debit and credit columns again. Sometimes the individual balances are correct,
                but the total is not.
              </p>
              <p className="reading-copy mt-4 text-slate-950">
                You can use our free{" "}
                <Link className="font-semibold underline underline-offset-4" href="/tools/trial-balance-calculator">
                  Trial Balance Calculator
                </Link>{" "}
                to check both totals and calculate the difference automatically. For a worked example, see{" "}
                <Link className="font-semibold underline underline-offset-4" href="/guides/trial-balance">
                  how to prepare a trial balance
                </Link>.
              </p>
            </section>

            <section className="mt-12">
              <SectionHeading id="match-balance" />
              <p className="reading-copy mt-4 text-slate-950">
                If the difference is RM500, check whether a balance of RM500 is missing from the smaller
                column or duplicated in the larger column.
              </p>
              <table className="mt-4 w-full max-w-md text-left text-sm leading-6 text-slate-950">
                <caption className="mb-2 text-left font-semibold">Loan payable</caption>
                <thead className="bg-slate-50">
                  <tr>
                    <th scope="col" className="px-2 py-2">Balance</th>
                    <th scope="col" className="px-2 py-2 text-right">Debit</th>
                    <th scope="col" className="px-2 py-2 text-right">Credit</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  <tr>
                    <th scope="row" className="px-2 py-2 font-medium">Recorded</th>
                    <td className="px-2 py-2 text-right">&mdash;</td>
                    <td className="px-2 py-2 text-right font-semibold text-rose-800">Missing RM500</td>
                  </tr>
                  <tr>
                    <th scope="row" className="px-2 py-2 font-medium">Corrected</th>
                    <td className="px-2 py-2 text-right">&mdash;</td>
                    <td className="px-2 py-2 text-right font-semibold tabular-nums text-positive">RM500</td>
                  </tr>
                </tbody>
              </table>
            </section>

            <section className="mt-12">
              <SectionHeading id="divide-by-2" />
              <p className="reading-copy mt-4 text-slate-950">
                An amount entered in the wrong column creates a difference of twice its value.
              </p>
              <p className="reading-copy mt-4 text-slate-950">
                <strong>Example:</strong> Rent Expense of RM400 was entered as a credit instead of a debit.
              </p>
              <p className="mt-4 grid max-w-lg grid-cols-[1fr_auto_1fr_auto_1fr] items-center gap-1 rounded-lg bg-slate-50 px-2 py-4 text-center text-sm text-slate-700 sm:gap-3">
                <span><strong className="block tabular-nums text-rose-800">RM400</strong> missing debit</span>
                <span>+</span>
                <span><strong className="block tabular-nums text-rose-800">RM400</strong> extra credit</span>
                <span>=</span>
                <span><strong className="block tabular-nums text-slate-950">RM800</strong> difference</span>
              </p>
              <p className="reading-copy mt-4 text-slate-950">
                If your difference is RM800, look for a balance of RM400 in the column with the higher total.
                Compare it with the ledger to confirm whether it belongs on the other side.
              </p>
            </section>

            <section className="mt-12">
              <SectionHeading id="divide-by-9" />
              <p className="reading-copy mt-4 text-slate-950">
                If the difference is divisible by 9, check for a transposition error (digits entered in the
                wrong order) or a misplaced decimal point.
              </p>
              <dl className="mt-4 grid max-w-lg grid-cols-3 gap-2 rounded-lg bg-slate-50 px-2 py-4 text-center text-sm text-slate-700">
                <div>
                  <dt>Correct</dt>
                  <dd className="mt-1 text-lg tabular-nums text-slate-950">RM<strong className="text-positive">54</strong>0</dd>
                </div>
                <div>
                  <dt>Incorrect</dt>
                  <dd className="mt-1 text-lg tabular-nums text-slate-950">RM<strong className="text-rose-800">45</strong>0</dd>
                </div>
                <div>
                  <dt>Difference</dt>
                  <dd className="mt-1 text-lg font-semibold tabular-nums text-slate-950">RM90</dd>
                </div>
              </dl>
              <p className="reading-copy mt-4 text-slate-950">
                RM90 &divide; 9 = 10. This is a useful clue, but it does not prove that a transposition error has occurred.
              </p>
            </section>

            <section className="mt-12">
              <SectionHeading id="systematic-search" />
              <p className="reading-copy mt-4 text-slate-950">If the previous checks do not reveal the error:</p>
              <ul className="reading-copy mt-2 list-disc pl-5 text-slate-950">
                <li>Compare each trial balance amount and column with its ledger balance.</li>
                <li>Check for missing accounts or incorrect opening balances.</li>
                <li>Review ledger calculations and journal entries for missing or incorrect postings.</li>
              </ul>
              <p className="reading-copy mt-4 text-slate-950">
                If the ledger itself is incorrect, correct the underlying accounting records rather than
                simply changing the trial balance.
              </p>
            </section>

            <section className="mt-12">
              <SectionHeading id="example" />
              <p className="reading-copy mt-4 text-slate-950">Consider the following trial balance:</p>
              <TrialBalanceTable />
              <p className="reading-copy mt-4 text-slate-950">
                <strong>Difference: <span className="text-rose-800">RM800</span></strong>
              </p>
              <p className="reading-copy mt-4 text-slate-950">
                Dividing RM800 by 2 gives RM400. After checking the ledger, we find that Rent Expense
                has a debit balance of RM400 but was copied into the credit column.
              </p>
              <p className="reading-copy mt-4 text-slate-950">
                Move <strong className="text-positive">RM400 from Credit to Debit</strong>:
              </p>
              <table className="mt-4 w-full max-w-lg text-left text-sm leading-6 text-slate-950">
                <thead className="bg-slate-50">
                  <tr>
                    <th scope="col" className="px-2 py-2">Balance</th>
                    <th scope="col" className="px-2 py-2 text-right">Before</th>
                    <th scope="col" className="px-2 py-2 text-right">After</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 tabular-nums">
                  <tr>
                    <th scope="row" className="px-2 py-2 font-medium">Rent Expense</th>
                    <td className="px-2 py-2 text-right font-semibold text-rose-800">RM400 credit</td>
                    <td className="px-2 py-2 text-right font-semibold text-positive">RM400 debit</td>
                  </tr>
                  {[
                    ["Total Debit", "RM6,500"],
                    ["Total Credit", "RM7,300"]
                  ].map(([label, before]) => (
                    <tr key={label}>
                      <th scope="row" className="px-2 py-2 font-medium">{label}</th>
                      <td className="px-2 py-2 text-right">{before}</td>
                      <td className="px-2 py-2 text-right">RM6,900</td>
                    </tr>
                  ))}
                  <tr className="font-semibold">
                    <th scope="row" className="px-2 py-2">Difference</th>
                    <td className="px-2 py-2 text-right text-rose-800">RM800</td>
                    <td className="px-2 py-2 text-right text-positive">RM0</td>
                  </tr>
                </tbody>
              </table>
              <p className="reading-copy mt-4 text-slate-950">The trial balance now balances.</p>
            </section>

            <section className="mt-12">
              <SectionHeading id="suspense" />
              <p className="reading-copy mt-4 text-slate-950">
                A suspense account can temporarily hold an unexplained difference. However, it does not fix
                the original error. The difference should be investigated and the suspense balance resolved.
              </p>
              <p className="reading-copy mt-4 text-slate-950">
                Remember that a balanced trial balance does not guarantee that every transaction is correct.
                Some mistakes affect both sides equally.
              </p>
              <p className="reading-copy mt-4 text-slate-950">
                Read our guide on{" "}
                <Link className="font-semibold underline underline-offset-4" href="/guides/errors-not-revealed-by-a-trial-balance">
                  6 Errors Not Revealed by a Trial Balance
                </Link>{" "}
                to learn more.
              </p>
            </section>

            <section className="mt-12">
              <SectionHeading id="sources" />
              <ul className="mt-5 divide-y divide-slate-200 border-t border-slate-200">
                {sources.map((source) => (
                  <li className="py-3" key={source.href}>
                    <a className="font-semibold text-slate-950 underline underline-offset-4" href={source.href}>
                      {source.label}
                    </a>
                  </li>
                ))}
              </ul>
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
