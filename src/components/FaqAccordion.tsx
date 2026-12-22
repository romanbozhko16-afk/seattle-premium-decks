import { siteConfig } from "@/data/siteConfig";

interface FaqAccordionProps {
  items: readonly { question: string; answer: string }[];
  compact?: boolean;
}

/**
 * Uses native HTML <details>/<summary> so 100% of FAQ text is present in raw
 * server-rendered HTML for Googlebot and AI crawlers while taking minimal
 * vertical space on screen.
 */
export function FaqAccordion({ items, compact = false }: FaqAccordionProps) {
  if (compact) {
    return (
      <div className="grid gap-x-8 border-t border-line md:grid-cols-2">
        {items.map((faq) => (
          <details
            key={faq.question}
            className="group border-b border-line py-2.5"
          >
            <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-[13px] font-medium text-ink transition-colors hover:text-cedar-600 [&::-webkit-details-marker]:hidden">
              <span>{faq.question}</span>
              <span
                aria-hidden="true"
                className="shrink-0 font-mono text-sm text-ink-muted transition-transform duration-150 group-open:rotate-45"
              >
                +
              </span>
            </summary>
            <p className="mt-2 pr-4 text-xs leading-relaxed text-ink-secondary">
              {faq.answer}
            </p>
          </details>
        ))}
      </div>
    );
  }

  return (
    <div className="divide-y divide-line border-y border-line-strong">
      {items.map((faq) => (
        <details key={faq.question} className="group py-3.5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-heading text-base font-semibold text-ink [&::-webkit-details-marker]:hidden">
            <span>{faq.question}</span>
            <span
              aria-hidden="true"
              className="shrink-0 font-mono text-base font-normal text-ink-muted transition-transform duration-150 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-ink-secondary">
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
        <li
          key={n.name}
          className="inline-flex items-center gap-3 whitespace-nowrap"
        >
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
