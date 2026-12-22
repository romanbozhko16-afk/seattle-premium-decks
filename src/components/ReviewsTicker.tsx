import { siteConfig } from "@/data/siteConfig";
import { StarIcon } from "@/components/Icons";

export function ReviewsTicker() {
  const reviews = siteConfig.reviews;

  return (
    <section
      aria-label="Verified Seattle customer reviews"
      className="border-b border-line bg-surface-muted py-5 sm:py-6"
    >
      {/* Clear, scannable rating summary bar */}
      <div className="mx-auto mb-4 flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5 text-amber-500" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((idx) => (
              <StarIcon key={idx} className="h-4 w-4" />
            ))}
          </div>
          <span className="font-heading text-sm font-bold text-ink">
            5.0 Rated in Seattle
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold">
          <a
            href={siteConfig.ratings.google.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-secondary transition-colors hover:text-cedar-600"
          >
            Google ({siteConfig.ratings.google.count})
          </a>
          <span aria-hidden="true" className="text-line-strong">
            &middot;
          </span>
          <a
            href={siteConfig.ratings.thumbtack.url}
            target="_blank"
            rel="noopener noreferrer"
            className="text-ink-secondary transition-colors hover:text-cedar-600"
          >
            Thumbtack ({siteConfig.ratings.thumbtack.count})
          </a>
        </div>
      </div>

      {/* Spacious, slow-gliding review cards marquee (pauses on hover) */}
      <div className="spd-marquee-wrap relative w-full overflow-hidden">
        <div className="spd-marquee-track items-stretch">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-stretch gap-4 pr-4"
            >
              {reviews.map((review) => (
                <figure
                  key={`${dupIndex}-${review.id}`}
                  className="flex w-[300px] shrink-0 flex-col justify-between rounded-lg border border-line bg-white px-5 py-4 shadow-[0_1px_3px_rgba(0,0,0,0.04)] sm:w-[360px]"
                >
                  <blockquote className="text-[14px] font-medium leading-snug text-ink sm:text-[15px]">
                    &ldquo;{review.quote}&rdquo;
                  </blockquote>
                  <figcaption className="mt-3 flex items-center justify-between gap-3 pt-1">
                    <span className="text-xs font-semibold text-ink">
                      {review.author}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-medium text-ink-muted">
                      <StarIcon className="h-3 w-3 text-amber-500" />
                      <span>5.0 {review.platform}</span>
                    </span>
                  </figcaption>
                </figure>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
