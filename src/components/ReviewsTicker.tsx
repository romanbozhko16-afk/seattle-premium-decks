import { siteConfig } from "@/data/siteConfig";
import { StarIcon } from "@/components/Icons";

export function ReviewsTicker() {
  const reviews = siteConfig.reviews;

  return (
    <section
      aria-label="Verified Seattle customer reviews"
      className="border-y border-line bg-surface"
    >
      <div className="mx-auto flex max-w-6xl flex-col sm:flex-row sm:items-center">
        {/* Compact fixed ratings links */}
        <div className="flex shrink-0 items-center gap-3 border-b border-line px-4 py-2.5 text-xs sm:border-b-0 sm:border-r sm:py-3 sm:pl-6 sm:pr-5 lg:pl-8">
          <span className="inline-flex items-center gap-1 font-semibold text-ink">
            <StarIcon className="h-3.5 w-3.5 text-cedar-600" />
            <span>5.0</span>
          </span>
          <a
            href={siteConfig.ratings.google.url}
            target="_blank"
            rel="noopener noreferrer"
            className="font-mono text-[11px] text-ink-secondary underline decoration-line-strong underline-offset-3 hover:text-cedar-600"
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
            className="font-mono text-[11px] text-ink-secondary underline decoration-line-strong underline-offset-3 hover:text-cedar-600"
          >
            Thumbtack ({siteConfig.ratings.thumbtack.count})
          </a>
        </div>

        {/* Slim infinite marquee */}
        <div className="spd-marquee-wrap relative flex-1 overflow-hidden py-2.5 sm:py-3">
          <div className="spd-marquee-track items-center">
            {[0, 1].map((dupIndex) => (
              <div
                key={dupIndex}
                aria-hidden={dupIndex === 1}
                className="flex shrink-0 items-center"
              >
                {reviews.map((review) => (
                  <span
                    key={`${dupIndex}-${review.id}`}
                    className="inline-flex items-center gap-2 whitespace-nowrap px-5 text-[13px] text-ink"
                  >
                    <StarIcon className="h-3 w-3 shrink-0 text-cedar-600" />
                    <span className="font-medium">&ldquo;{review.quote}&rdquo;</span>
                    <span className="font-mono text-[11px] text-ink-muted">
                      {review.author}, {review.platform}
                    </span>
                    <span aria-hidden="true" className="pl-3 text-line-strong">
                      /
                    </span>
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
