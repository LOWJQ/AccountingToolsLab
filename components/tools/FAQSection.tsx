import { ChevronDown } from "lucide-react";

type FAQItem = {
  question: string;
  answer: string;
};

type FAQSectionProps = {
  faqs: FAQItem[];
  eyebrow?: string;
  id?: string;
  showTopBorder?: boolean;
  title?: string;
};

export function FAQSection({
  eyebrow = "FAQ",
  faqs,
  id,
  showTopBorder = true,
  title = "Frequently Asked Questions"
}: FAQSectionProps) {
  return (
    <section className={`${showTopBorder ? "border-t border-stone-200 " : ""}pt-6`} id={id}>
      {eyebrow ? <p className="text-sm font-medium tracking-wide text-slate-500">{eyebrow}</p> : null}
      <h2 className={`${eyebrow ? "mt-3 " : ""}text-2xl font-semibold tracking-tight text-stone-950`}>
        {title}
      </h2>
      <div className="mt-3 divide-y divide-stone-200">
        {faqs.map((faq) => (
          <details className="group py-1" key={faq.question}>
            <summary className="flex min-h-11 cursor-pointer list-none items-center justify-between gap-3 rounded py-2 text-base font-medium text-stone-950 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <ChevronDown
                aria-hidden="true"
                className="h-4 w-4 shrink-0 text-stone-500 transition-transform group-open:rotate-180 motion-reduce:transition-none"
              />
            </summary>
            <p className="reading-copy pb-3 pt-1 text-stone-700">{faq.answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}
