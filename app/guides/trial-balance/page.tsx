import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GuideMeta } from "@/components/guides/GuideMeta";
import { GuideMobileContents, GuideTableOfContents } from "@/components/guides/GuideTableOfContents";
import { ArticleJsonLd } from "@/components/seo/ArticleJsonLd";
import { BreadcrumbJsonLd } from "@/components/seo/BreadcrumbJsonLd";
import { guideBySlug, guideLink } from "@/lib/data/guides";
import { createGuideMetadata } from "@/lib/seo/metadata";
import { siteConfig } from "@/lib/seo/site";

const guide = guideBySlug("trial-balance");
const pageTitle = guide.title;
const imagePath = "/guides/trial-balance-journal.webp";

export const metadata = createGuideMetadata({
  slug: guide.slug,
  title: pageTitle,
  description: guide.description
});

const headings = {
  purpose: "Purpose of a Trial Balance",
  format: "Trial Balance Format",
  preparation: "How to Prepare a Trial Balance",
  types: "Three Types of Trial Balance",
  comparison: "Trial Balance vs. Balance Sheet",
  checks: "What If the Trial Balance Does Not Balance?",
  sources: "Sources"
};

const tableOfContents = Object.entries(headings).map(([id, label]) => ({ label, href: `#${id}` }));

const sources = [
  { label: "OpenStax: 3.6 Prepare a Trial Balance",
    href: "https://openstax.org/books/principles-financial-accounting/pages/3-6-prepare-a-trial-balance" },
  { label: "OpenStax: 4.4 Use the Ledger Balances to Prepare an Adjusted Trial Balance",
    href: "https://openstax.org/books/principles-financial-accounting/pages/4-4-use-the-ledger-balances-to-prepare-an-adjusted-trial-balance" },
  { label: "OpenStax: 5.2 Prepare a Post-Closing Trial Balance",
    href: "https://openstax.org/books/principles-financial-accounting/pages/5-2-prepare-a-post-closing-trial-balance" }
];

const sidebarGuides = [
  guideLink("why-trial-balance-not-balancing"),
  guideLink("errors-not-revealed-by-a-trial-balance"),
  guideLink("journal-entries-for-beginners")
];

const transactions = [
  ["Owner invests cash", "Cash", "Capital", 5000],
  ["Buy equipment for cash", "Equipment", "Cash", 1200],
  ["Provide services on credit", "Accounts Receivable", "Service Revenue", 800],
  ["Pay rent", "Rent Expense", "Cash", 300],
  ["Buy supplies on credit", "Supplies", "Accounts Payable", 400]
] as const;

const amounts = new Intl.NumberFormat("en-MY");
const subheading = "mt-6 text-lg font-semibold text-slate-950";
const copy = "reading-copy mt-3 text-slate-950";
const link = "font-semibold underline underline-offset-4";

function Table({ headers, rows, caption }: {
  headers: string[];
  rows: (string | number)[][];
  caption?: string;
}) {
  const cell = "px-2 py-3 align-top sm:px-4";
  const column = (index: number) => headers[index].includes("(RM)") ? "text-right tabular-nums" : "";
  return (
    <div className="mt-4 rounded-lg border border-slate-200">
      <table className="w-full table-fixed text-left text-sm leading-6 text-slate-950">
        {caption && <caption className="px-3 py-3 font-semibold">{caption}</caption>}
        <thead className="bg-slate-50">
          <tr>
            {headers.map((header, index) => (
              <th key={header} scope="col" className={`${cell} ${column(index)} ${index === 0 ? "w-2/5" : ""}`}>
                {header}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="divide-y divide-slate-100">
          {rows.map(([label, ...values]) => (
            <tr key={label} className={label === "Total" ? "font-semibold" : ""}>
              <th scope="row" className={`${cell} font-medium`}>{label}</th>
              {values.map((value, index) => (
                <td key={index} className={`${cell} ${column(index + 1)}`}>
                  {typeof value === "number" ? amounts.format(value) : value}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function CashFlowDiagram() {
  const panel = "min-w-0 flex-1 rounded-lg border border-slate-200 p-4";
  const title = "mb-3 border-b border-slate-200 pb-2 text-base font-semibold";
  const arrow = <ArrowRight aria-hidden="true" className="h-5 w-5 self-center rotate-90 text-slate-500 lg:rotate-0" />;
  return (
    <figure aria-label="Journal to cash ledger to trial balance" className="mt-5 flex flex-col gap-3 text-sm leading-6 text-slate-950 lg:flex-row">
      <div className={panel}>
        <h4 className={title}>Journal</h4>
        <dl className="grid grid-cols-[1fr_auto] gap-x-2 gap-y-1 tabular-nums">
          <dt>Owner&apos;s investment</dt><dd className="text-right">+RM5,000</dd>
          <dt>Equipment purchase</dt><dd className="text-right">&minus;RM1,200</dd>
          <dt>Rent payment</dt><dd className="text-right">&minus;RM300</dd>
        </dl>
      </div>
      {arrow}
      <div className={panel}>
        <h4 className={title}>Cash Ledger</h4>
        <table className="w-full text-right tabular-nums">
          <thead><tr><th scope="col">Debit</th><th scope="col">Credit</th></tr></thead>
          <tbody>
            <tr><td>RM5,000</td><td>RM1,200</td></tr>
            <tr><td></td><td>RM300</td></tr>
          </tbody>
        </table>
        <p className="mt-2">Balance: <strong className="text-positive">RM3,500 debit</strong></p>
      </div>
      {arrow}
      <div className={panel}>
        <h4 className={title}>Trial Balance</h4>
        <table className="w-full text-right tabular-nums">
          <thead>
            <tr><th scope="col" className="text-left">Account</th><th scope="col">Debit</th><th scope="col">Credit</th></tr>
          </thead>
          <tbody>
            <tr><th scope="row" className="text-left font-medium">Cash</th><td className="font-semibold text-positive">RM3,500</td><td>&mdash;</td></tr>
          </tbody>
        </table>
      </div>
    </figure>
  );
}

function Diagram({ src, alt, compact = false }: { src: string; alt: string; compact?: boolean }) {
  return (
    <a href={src} className="mt-5 block rounded-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus">
      <Image src={src} alt={alt} width={1536} height={1024}
        sizes="(min-width: 1024px) 65vw, 100vw"
        className={`h-auto w-full rounded-lg border border-slate-200 ${compact ? "aspect-[16/5] object-cover" : ""}`}
      />
    </a>
  );
}

function SectionHeading({ id }: { id: keyof typeof headings }) {
  return (
    <header id={id} className="scroll-mt-28">
      <h2 className="section-title text-slate-950">{headings[id]}</h2>
    </header>
  );
}

export default function TrialBalanceGuidePage() {
  const pageUrl = `${siteConfig.url}${guide.href}`;

  return (
    <div className="bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: siteConfig.url },
          { name: "Guides", url: `${siteConfig.url}/guides` },
          { name: "Trial Balance", url: pageUrl }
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
            <li aria-current="page" className="font-medium text-slate-950">Trial Balance</li>
          </ol>
        </nav>

        <div className="mt-8 grid gap-10 lg:grid-cols-[minmax(0,1fr)_320px] lg:gap-16">
          <article className="guide-article min-w-0">
            <header>
              <h1 className="mt-4 article-title text-slate-950">
                {pageTitle}
              </h1>
              <p className="reading-copy mt-5 text-slate-950 sm:text-lg sm:leading-7">
                A trial balance lists the balances of a business&apos;s ledger accounts in two columns,
                debit and credit. It helps you check whether the two totals match.
              </p>
              <GuideMeta slug={guide.slug} />
            </header>

            <GuideMobileContents items={tableOfContents} />

            <section className="mt-12">
              <SectionHeading id="purpose" />
              <p className={copy}>
                At the end of a month or year, use the trial balance to review account balances
                before preparing financial statements. Unequal totals can point to a missing
                posting, a calculation error or an amount in the wrong column.
              </p>
            </section>

            <section className="mt-12">
              <SectionHeading id="format" />
              <p className={copy}>
                Start with the business name and reporting date. List each account with a balance
                once. Put its final balance in either the debit or the credit column.
              </p>
              <Table headers={["Account type", "Normal balance"]} rows={[
                ["Assets", "Debit"], ["Liabilities", "Credit"], ["Equity", "Credit"],
                ["Revenue", "Credit"], ["Expenses", "Debit"]
              ]} />
              <p className={copy}>
                Some accounts are exceptions. For example, accumulated depreciation reduces the
                value of an asset and normally has a credit balance.
              </p>
              <p className={copy}>
                <Link className={link} href="#completed-example">See the completed trial balance</Link>
              </p>
            </section>

            <section className="mt-12">
              <SectionHeading id="preparation" />
              <h3 className={subheading}>January recap</h3>
              <Table headers={["Transaction", "Amount (RM)"]}
                rows={transactions.map(([description, , , amount]) => [description, amount])}
              />
              <h3 className={subheading}>Step 1. Record the journal entries</h3>
              <p className={copy}>
                For each transaction, debit the first account and credit the second for the same amount.
              </p>
              <Table caption="January journal entries" headers={["Debit account", "Credit account", "Amount (RM)"]}
                rows={transactions.map(([, debit, credit, amount]) => [debit, credit, amount])}
              />

              <h3 className={subheading}>Step 2. Calculate the ledger balances</h3>
              <p className={copy}>
                Group the entries by account. Cash has a RM5,000 debit from the owner&apos;s investment
                and two credits for equipment (RM1,200) and rent (RM300). The credit sale and the supplies
                purchase on credit leave cash unchanged.
              </p>
              <p className={copy}>
                Cash balance = RM5,000 &minus; RM1,200 &minus; RM300 = <strong>RM3,500 debit</strong>.
                Repeat this process for each account.
              </p>
              <CashFlowDiagram />

              <h3 id="completed-example" className={`${subheading} scroll-mt-28`}>Step 3. Prepare the trial balance</h3>
              <p className={copy}>Transfer each ledger balance to the correct column.</p>
              <Table caption="Example Business &mdash; Unadjusted Trial Balance as at 31 January"
                headers={["Account", "Debit (RM)", "Credit (RM)"]}
                rows={[
                  ["Cash", 3500, ""], ["Accounts Receivable", 800, ""], ["Supplies", 400, ""],
                  ["Equipment", 1200, ""], ["Accounts Payable", "", 400], ["Capital", "", 5000],
                  ["Service Revenue", "", 800], ["Rent Expense", 300, ""], ["Total", 6200, 6200]
                ]}
              />

              <h3 className={subheading}>Step 4. Compare the totals</h3>
              <p className={copy}>
                Total debits and credits are both RM6,200, so the difference is RM0.
                Try these balances in the{" "}
                <Link className={link} href="/tools/trial-balance-calculator">Trial Balance Calculator</Link>.
              </p>
            </section>

            <section className="mt-12">
              <SectionHeading id="types" />
              <p className={copy}>
                The business used RM100 of supplies in January. Assume there are no other adjustments
                or owner withdrawals.
              </p>
              <h3 className={subheading}>1. Unadjusted trial balance</h3>
              <p className={copy}>
                Before the adjustment, the trial balance still shows RM400 of supplies.
                The business has yet to record the supplies it used.
              </p>

              <h3 className={subheading}>2. Adjusted trial balance</h3>
              <p className={copy}>
                On 31 January, debit Supplies Expense and credit Supplies by RM100. This leaves
                RM300 in Supplies and records RM100 as an expense. Both columns still total RM6,200.
              </p>
              <p className={copy}>
                Use the adjusted balances to prepare financial statements. January&apos;s profit is
                RM800 in revenue less RM300 in rent and RM100 in supplies expense, or <strong>RM400</strong>.
              </p>

              <h3 className={subheading}>3. Post-closing trial balance</h3>
              <p className={copy}>
                After preparing the financial statements, close the revenue and expense accounts
                through Income Summary. Their balances start at zero in February.
              </p>
              <Table caption="Closing entries on 31 January" headers={["Debit account", "Credit account", "Amount (RM)"]}
                rows={[
                  ["Service Revenue", "Income Summary", 800],
                  ["Income Summary", "Rent Expense", 300],
                  ["Income Summary", "Supplies Expense", 100],
                  ["Income Summary", "Capital", 400]
                ]}
              />
              <p className={copy}>
                The last entry transfers the RM400 profit to the owner&apos;s capital account. The new balance is
                RM5,000 + RM400 = <strong>RM5,400</strong>. Only assets, liabilities and capital carry
                forward. The post-closing trial balance totals RM5,800 on each side.
              </p>
              <Diagram src="/guides/trial-balance-types.webp" compact
                alt="Supplies fall from RM400 to RM300 after recording RM100 of supplies expense. Closing resets revenue and expenses to zero and transfers RM400 profit to capital, bringing it to RM5,400."
              />
            </section>

            <section className="mt-12">
              <SectionHeading id="comparison" />
              <p className={copy}>
                A trial balance is a bookkeeping worksheet that checks all ledger balances.
                A balance sheet is a financial statement showing what a business owns, what it
                owes and the owner&apos;s equity on a particular date.
              </p>
              <p className={copy}>
                January&apos;s adjusted trial balance includes RM800 of revenue and RM400 of expenses.
                The balance sheet includes the resulting profit in equity. It shows
                <strong> RM5,800 in assets = RM400 in liabilities + RM5,400 in equity</strong>.
              </p>
              <Diagram src="/guides/trial-balance-balance-sheet.webp"
                alt="The adjusted trial balance totals RM6,200 in each column. The balance sheet shows RM5,800 in assets, equal to RM400 in liabilities plus RM5,400 in equity."
              />
            </section>

            <section className="mt-12">
              <SectionHeading id="checks" />
              <p className={copy}>
                Calculate the difference first. Then check for missing balances, incorrect amounts
                or entries in the wrong column. Read{" "}
                <Link className={link} href="/guides/why-trial-balance-not-balancing">
                  Why Is My Trial Balance Not Balancing?
                </Link>{" "}for step-by-step checks.
              </p>
              <p className={copy}>
                Even when the totals match, a transaction may be missing or recorded in the wrong
                account. Learn more in{" "}
                <Link className={link} href="/guides/errors-not-revealed-by-a-trial-balance">
                  6 Errors Not Revealed by a Trial Balance
                </Link>.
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
