import { siteConfig } from "@/data/siteConfig";

interface FaqAccordionProps {
  items: readonly { question: string; answer: string }[];
}

/**
 * Uses native HTML <details>/<summary> so 100% of FAQ text is present in raw
 * server-rendered HTML for Googlebot and AI crawlers while staying visually
 * clean and scannable for visitors.
 */
export function FaqAccordion({ items }: FaqAccordionProps) {
  return (
    <div className="divide-y divide-line border-y border-line-strong">
      {items.map((faq, index) => (
        <details
          key={faq.question}
          open={index === 0}
          className="group py-4 sm:py-5"
        >
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-ink sm:text-lg [&::-webkit-details-marker]:hidden">
            <span>{faq.question}</span>
            <span
              aria-hidden="true"
              className="shrink-0 font-mono text-lg font-normal text-ink-muted transition-transform duration-200 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-secondary sm:text-[15px]">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

export function SeattleServiceStrip() {
  return (
    <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 text-sm text-ink-secondary">
      {siteConfig.neighborhoods.map((n, idx) => (
        <li key={n.name} className="inline-flex items-center gap-3 whitespace-nowrap">
          <span className="font-medium text-ink">{n.name}</span>
          {idx < siteConfig.neighborhoods.length - 1 && (
            <span aria-hidden="true" className="text-line-strong">
              &middot;
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}
