import Image from "next/image";
import Link from "next/link";
import { guideLink } from "@/lib/data/guides";
import { toolLink } from "@/lib/data/tools";

type FooterLink = {
  href: string;
  label: string;
};

const footerSections: Array<{ links: FooterLink[]; title: string }> = [
  {
    title: "Tools",
    links: [
      toolLink("invoice-generator"),
      toolLink("sst-calculator-malaysia"),
      toolLink("trial-balance-calculator"),
      toolLink("cash-flow-calculator"),
      toolLink("bank-reconciliation"),
      { label: "All Tools", href: "/tools" }
    ]
  },
  {
    title: "Guides",
    links: [
      guideLink("what-should-an-invoice-include-before-you-send-it"),
      guideLink("do-i-need-to-register-for-sst-malaysia"),
      guideLink("debit-vs-credit"),
      { label: "All Guides", href: "/guides" }
    ]
  },
  {
    title: "Company",
    links: [
      { label: "About Us", href: "/about" },
      { label: "Editorial Policy", href: "/editorial-policy" },
      { label: "Contact", href: "/contact" },
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms of Use", href: "/terms" }
    ]
  }
];

const trustPoints = ["Free tools", "MYR support", "No sign-up needed"];

export function Footer() {
  return (
    <footer className="border-t border-stone-200 bg-white pb-[env(safe-area-inset-bottom,0px)] text-stone-900">
      <div className="page-frame py-12 sm:py-14 lg:py-16">
        <div className="flex flex-col gap-12 lg:flex-row lg:items-start lg:justify-between lg:gap-16">
          <section aria-labelledby="footer-brand" className="max-w-[420px]">
            <Link className="inline-flex items-center" href="/" aria-label="AccountingToolsLab home">
              <Image
                alt="AccountingToolsLab"
                className="h-auto w-[190px] sm:w-[220px]"
                height={52}
                src="/logo-optimized.png"
                width={220}
              />
            </Link>
            <h2 className="sr-only" id="footer-brand">
              AccountingToolsLab
            </h2>
            <p className="mt-5 text-sm leading-6 text-stone-600 sm:text-base sm:leading-6">
              Free accounting tools and guides for small businesses, freelancers, students, and
              beginners.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs font-medium text-stone-500">
              {trustPoints.map((point, index) => (
                <span className="inline-flex items-center" key={point}>
                  {index > 0 ? <span aria-hidden="true" className="mr-3 text-stone-300">·</span> : null}
                  {point}
                </span>
              ))}
            </div>
          </section>

          <nav aria-label="Footer navigation" className="w-full max-w-[680px]">
            <div className="grid gap-8 sm:grid-cols-3 sm:gap-10">
              {footerSections.map((section) => (
                <div key={section.title}>
                  <h2 className="text-sm font-semibold text-stone-950">{section.title}</h2>
                  <ul className="mt-4 space-y-3">
                    {section.links.map((link) => (
                      <li key={link.href}>
                        <Link
                          className="text-sm leading-6 text-stone-500 transition hover:text-stone-950 focus:outline-none"
                          href={link.href}
                        >
                          {link.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </nav>
        </div>

        <div className="mt-10 border-t border-stone-200 pt-5 sm:mt-12 sm:pt-6">
          <p className="text-xs leading-5 text-stone-500">
            The tools and guides on this site are for general information and everyday
            record-keeping. They are based on publicly published Malaysian guidance and are not tax,
            legal, or accounting advice. Confirm anything that affects your filings with the
            relevant authority or a qualified professional. See our{" "}
            <Link className="underline underline-offset-4 hover:text-stone-800" href="/editorial-policy">
              editorial policy
            </Link>
            .
          </p>
          <div className="mt-4 flex flex-col gap-3 text-xs text-stone-500 sm:flex-row sm:items-center sm:justify-between">
            <p>Copyright 2026 AccountingToolsLab. All rights reserved.</p>
            <p>Built for simple invoices, business checks, and accounting learning.</p>
          </div>
        </div>
      </div>
    </footer>
  );
}
