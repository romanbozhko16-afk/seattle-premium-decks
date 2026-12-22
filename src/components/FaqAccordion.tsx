import { siteConfig } from "@/data/siteConfig";

interface FaqAccordionProps {
  items: readonly { question: string; answer: string }[];
  singleLineDrawer?: boolean;
}

/**
 * Native HTML <details> keeps 100% of FAQ text in raw HTML for Googlebot and
 * AI crawlers while collapsing down to a single 44px row on screen.
 */
export function FaqAccordion({
  items,
  singleLineDrawer = false,
}: FaqAccordionProps) {
  if (singleLineDrawer) {
    return (
      <details className="group">
        <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-3 text-xs font-medium text-ink-muted transition-colors hover:text-ink [&::-webkit-details-marker]:hidden">
          <span>
            Seattle Deck FAQs: Permits, Cedar vs. Composite, Pricing &amp; Timeline
          </span>
          <span
            aria-hidden="true"
            className="shrink-0 font-mono text-sm transition-transform duration-150 group-open:rotate-45"
          >
            +
          </span>
        </summary>
        <div className="grid gap-x-8 gap-y-4 border-t border-line pb-5 pt-4 md:grid-cols-2">
          {items.map((faq) => (
            <div key={faq.question}>
              <h3 className="text-xs font-semibold text-ink">{faq.question}</h3>
              <p className="mt-1 text-xs leading-relaxed text-ink-secondary">
                {faq.answer}
              </p>
            </div>
          ))}
        </div>
      </details>
    );
  }

  return (
    <div className="divide-y divide-line border-y border-line">
      {items.map((faq) => (
        <details key={faq.question} className="group py-3.5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-sm font-semibold text-ink [&::-webkit-details-marker]:hidden">
            <span>{faq.question}</span>
            <span
              aria-hidden="true"
              className="shrink-0 font-mono text-base font-normal text-ink-muted transition-transform duration-150 group-open:rotate-45"
            >
              +
            </span>
          </summary>
          <p className="mt-2 max-w-2xl text-sm leading-relaxed text-ink-secondary">
            {faq.answer}
          </p>
        </details>
      ))}
    </div>
  );
}

export function SeattleServiceStrip() {
  return (
    <ul className="flex flex-wrap items-center gap-x-2.5 gap-y-1.5 text-xs text-ink-secondary">
      {siteConfig.neighborhoods.map((n, idx) => (
        <li
          key={n.name}
          className="inline-flex items-center gap-2.5 whitespace-nowrap"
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
