import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { guideCard } from "@/lib/data/guides";

type RelatedGuideCardProps = {
  /** Label for the guide section, e.g. "Trial balance guide". */
  eyebrow: string;
  /** Slug of the guide to link. Title and description come from the record. */
  slug: string;
  showTopBorder?: boolean;
};

export function RelatedGuideCard({
  eyebrow,
  showTopBorder = true,
  slug
}: RelatedGuideCardProps) {
  const guide = guideCard(slug);

  return (
    <section className={showTopBorder ? "border-t border-slate-200 pt-6" : undefined}>
      <h2 className="text-xl font-semibold tracking-tight text-slate-950">
        {eyebrow}
      </h2>
      <Link
        className="mt-1 inline-flex min-h-11 max-w-full items-center gap-2 rounded font-semibold text-slate-800 underline decoration-slate-300 underline-offset-4 hover:decoration-current focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus"
        href={guide.href}
      >
        <span className="min-w-0">{guide.title}</span>
        <ArrowRight aria-hidden="true" className="h-4 w-4 shrink-0 text-slate-500" />
      </Link>
      <p className="reading-copy text-slate-600">{guide.description}</p>
    </section>
  );
}
