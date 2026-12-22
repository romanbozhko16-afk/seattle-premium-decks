import { siteConfig } from "@/data/siteConfig";
import { StarIcon } from "@/components/Icons";

export function ReviewsTicker() {
  const reviews = siteConfig.reviews;

  return (
    <section
      aria-label="Verified Seattle customer reviews"
      className="border-y border-black/10 bg-gradient-to-r from-[#a64419] via-[#b84f1e] to-[#a64419] py-6 sm:py-7"
    >
      {/* High-contrast summary bar on signature cedar band */}
      <div className="mx-auto mb-4 flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="flex items-center gap-0.5 text-amber-300" aria-hidden="true">
            {[0, 1, 2, 3, 4].map((idx) => (
              <StarIcon key={idx} className="h-4 w-4" />
            ))}
          </div>
          <span className="font-heading text-sm font-bold text-white">
            5.0 Rated in Seattle
          </span>
        </div>

        <div className="flex items-center gap-3 text-xs font-semibold">
          <a
            href={siteConfig.ratings.google.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="reviews-google-header"
            className="text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Google ({siteConfig.ratings.google.count}) &#8599;
          </a>
          <span aria-hidden="true" className="text-white/40">
            &middot;
          </span>
          <a
            href={siteConfig.ratings.thumbtack.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cta="reviews-thumbtack-header"
            className="text-white/90 underline-offset-4 transition-colors hover:text-white hover:underline"
          >
            Thumbtack ({siteConfig.ratings.thumbtack.count}) &#8599;
          </a>
        </div>
      </div>

      {/* Clickable crisp white review cards gliding on signature cedar band (pauses on hover) */}
      <div className="spd-marquee-wrap relative w-full overflow-hidden py-1">
        <div className="spd-marquee-track items-stretch">
          {[0, 1].map((dupIndex) => (
            <div
              key={dupIndex}
              aria-hidden={dupIndex === 1}
              className="flex shrink-0 items-stretch gap-4 pr-4"
            >
              {reviews.map((review) => {
                const reviewHref =
                  review.platform === "Google"
                    ? siteConfig.ratings.google.url
                    : siteConfig.ratings.thumbtack.url;

                return (
                  <a
                    key={`${dupIndex}-${review.id}`}
                    href={reviewHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    tabIndex={dupIndex === 1 ? -1 : undefined}
                    data-cta={`review-card-${review.platform.toLowerCase()}`}
                    aria-label={`Read ${review.author}'s 5-star review on ${review.platform}`}
                    className="group flex w-[300px] shrink-0 flex-col justify-between rounded-lg bg-white px-5 py-4 text-left shadow-[0_6px_18px_rgba(61,24,8,0.2)] transition-all duration-200 hover:-translate-y-0.5 hover:shadow-[0_10px_24px_rgba(61,24,8,0.28)] sm:w-[360px]"
                  >
                    <blockquote className="text-[14px] font-medium leading-snug text-ink sm:text-[15px]">
                      &ldquo;{review.quote}&rdquo;
                    </blockquote>
                    <div className="mt-3 flex items-center justify-between gap-3 pt-1">
                      <span className="text-xs font-semibold text-ink">
                        {review.author}
                      </span>
                      <span className="inline-flex items-center gap-1 text-xs font-semibold text-cedar-700 transition-colors group-hover:text-cedar-600">
                        <StarIcon className="h-3 w-3 text-amber-500" />
                        <span>5.0 {review.platform}</span>
                        <span aria-hidden="true" className="text-[11px]">
                          &#8599;
                        </span>
                      </span>
                    </div>
                  </a>
                );
              })}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
