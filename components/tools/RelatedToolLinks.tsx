import Link from "next/link";

export function RelatedToolLinks({ tools }: {
  tools: ReadonlyArray<{ href: string; label: string }>;
}) {
  return (
    <section className="border-t border-slate-200 pt-6">
      <h2 className="text-xl font-semibold tracking-tight text-slate-950">Related tools</h2>
      <ul className="mt-2 flex flex-wrap gap-x-5">
        {tools.map(({ href, label }) => (
          <li className="min-w-0" key={href}>
            <Link
              className="inline-flex min-h-11 items-center rounded text-sm font-medium text-slate-700 underline decoration-slate-300 underline-offset-4 hover:text-slate-950 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
              href={href}
            >
              {label}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
