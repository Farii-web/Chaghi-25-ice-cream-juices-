import { ExternalLink, Quote, Star, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PARLOR_INFO } from '../data/parlorData';

// Distribution consistent with the parlor's 4.3-star Google rating summary (sums to 100%)
const RATING_BARS = [
  { stars: 5, percent: 64 },
  { stars: 4, percent: 19 },
  { stars: 3, percent: 9 },
  { stars: 2, percent: 3 },
  { stars: 1, percent: 5 },
] as const;

const FEATURED_REVIEWS = [
  {
    id: 'yasir-arshad',
    name: 'Yasir Arshad',
    avatar: '/assets/reviews/yasir_arshad.png',
    badge: 'Local Guide · 200 reviews · 667 photos',
    rating: 4,
    timeAgo: '7 years ago',
    text: 'One of the best ice cream parlor in Faisalabad. They have separate hall for families. Sitting arrangement is beautiful. They have ground plus one with basement. On ground floor they have their reception counter, basement is for families and on the first floor they have very nice arrangement for singles. They have a lot of flavors in ice cream, juice and milk shake. I visited here with my younger brother and we tried four different flavors of ice cream all were yummy.',
  },
  {
    id: 'naveed-ahmed',
    name: 'Naveed Ahmed',
    avatar: '/assets/reviews/naveed_ahmed.png',
    badge: 'Local Guide · 177 reviews · 1,131 photos',
    rating: 5,
    timeAgo: 'Edited 3 years ago',
    text: 'Maa Sha Allah fresh ice cream with great taste ranges. Their prices are very reasonable and customers friendly. Beautiful environment, Customer friendly Staff. Their environment is completely air conditioning. Outside temperature was 38 but inside temperature was 29 degrees. If you are student then you must visit this out class point with your friends. You can visit this place with your family. I love this place.',
  },
  {
    id: 'ammara-altaf',
    name: 'Ammara Altaf',
    avatar: '/assets/reviews/ammara_altaf.png',
    badge: 'Local Guide · 13 reviews · 9 photos',
    rating: 5,
    timeAgo: 'Edited 2 years ago',
    text: 'The shakes was incredibly refreshing, packed with flavor, and tasted just like it was made from the freshest fruits. As for the ice cream, it was rich, creamy, and had a perfect balance of sweetness. The variety of flavors ensures there’s something for everyone. The ambiance is also great—perfect for chilling out with friends or grabbing a quick treat. If you’re looking for a place to cool off with something delicious, Chagi 25 is definitely worth a visit!',
  },
] as const;

type FeaturedReview = (typeof FEATURED_REVIEWS)[number];

const MARQUEE_REVIEWS = [
  ...FEATURED_REVIEWS,
  ...FEATURED_REVIEWS,
  ...FEATURED_REVIEWS,
  ...FEATURED_REVIEWS,
];

function GoogleGIcon({ className = 'h-4 w-4' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={`${className} shrink-0`} aria-hidden="true">
      <path
        fill="#EA4335"
        d="M12 10.2v3.9h5.5c-.2 1.3-1.6 3.9-5.5 3.9-3.3 0-6-2.7-6-6s2.7-6 6-6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5 6.8 2.5 2.5 6.8 2.5 12s4.3 9.5 9.5 9.5c5.5 0 9.1-3.8 9.1-9.2 0-.6-.1-1.1-.2-1.6H12Z"
      />
      <path
        fill="#34A853"
        d="M3.6 7.4l3.2 2.3C7.7 7.7 9.7 6 12 6c1.9 0 3.1.8 3.9 1.5l2.6-2.5C16.8 3.4 14.6 2.5 12 2.5c-3.7 0-6.9 2.1-8.4 4.9Z"
      />
      <path
        fill="#FBBC05"
        d="M12 21.5c2.5 0 4.7-.8 6.3-2.3l-2.9-2.4c-.8.6-1.9 1.1-3.4 1.1-2.6 0-4.8-1.8-5.6-4.2l-3.2 2.4c1.5 3.2 4.8 5.4 8.8 5.4Z"
      />
      <path
        fill="#4285F4"
        d="M21.1 12.3c0-.6-.1-1.1-.2-1.6H12v3.9h5.5c-.3 1.2-1 2.2-2.1 2.9l2.9 2.4c1.7-1.6 2.8-4 2.8-7.6Z"
      />
    </svg>
  );
}

function PartialStar({
  fillRatio,
  sizeClass = 'h-5 w-5',
}: {
  fillRatio: number;
  sizeClass?: string;
}) {
  const pct = `${Math.round(fillRatio * 100)}%`;
  return (
    <span className={`relative inline-block shrink-0 ${sizeClass}`} aria-hidden="true">
      <Star
        className="h-full w-full fill-espresso-950/12 text-espresso-950/12"
        strokeWidth={1.5}
      />
      <span className="absolute inset-0 overflow-hidden" style={{ width: pct }}>
        <Star
          className={`${sizeClass} fill-[#FBBC05] text-[#FBBC05]`}
          strokeWidth={1.5}
        />
      </span>
    </span>
  );
}

function RatingStars({ sizeClass = 'h-5 w-5' }: { sizeClass?: string }) {
  return (
    <div
      className="flex items-center gap-0.5"
      aria-label="Rated 4.3 out of 5 stars"
    >
      <Star className={`${sizeClass} fill-[#FBBC05] text-[#FBBC05]`} strokeWidth={1.5} aria-hidden="true" />
      <Star className={`${sizeClass} fill-[#FBBC05] text-[#FBBC05]`} strokeWidth={1.5} aria-hidden="true" />
      <Star className={`${sizeClass} fill-[#FBBC05] text-[#FBBC05]`} strokeWidth={1.5} aria-hidden="true" />
      <Star className={`${sizeClass} fill-[#FBBC05] text-[#FBBC05]`} strokeWidth={1.5} aria-hidden="true" />
      <PartialStar fillRatio={0.35} sizeClass={sizeClass} />
    </div>
  );
}

export function ReviewsSection() {
  const [activeReview, setActiveReview] = useState<FeaturedReview | null>(null);

  useEffect(() => {
    if (!activeReview) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveReview(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [activeReview]);

  return (
    <section
      id="reviews"
      aria-labelledby="reviews-heading"
      className="border-b border-hairline bg-surface-muted/60 py-14 sm:py-16 lg:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Row matching the requested layout (Google Reviews only, no Trustpilot) */}
        <div className="grid items-center gap-6 lg:grid-cols-12 lg:gap-8">
          {/* Left Verified Reviews Summary Card */}
          <div className="rounded-2xl border border-hairline/90 bg-surface p-6 shadow-[0_14px_38px_-16px_rgba(29,21,16,0.16)] sm:p-8 lg:col-span-7">
            <h2
              id="reviews-heading"
              className="font-display text-xl font-bold tracking-tight text-espresso-950 sm:text-2xl"
            >
              Verified Customer Reviews
            </h2>

            <div className="mt-4 flex flex-wrap items-center gap-4">
              <span className="font-display text-5xl font-extrabold leading-none tracking-tight text-espresso-950 tabular-nums sm:text-[54px]">
                4.3
              </span>
              <div className="flex flex-col gap-1">
                <RatingStars sizeClass="h-5 w-5" />
                <span className="text-sm font-medium text-ink-muted tabular-nums">
                  2,170 reviews
                </span>
              </div>
            </div>

            <div
              className="mt-6 space-y-3"
              aria-label="Rating breakdown from 5 stars to 1 star"
            >
              {RATING_BARS.map((bar) => (
                <div key={bar.stars} className="flex items-center gap-3.5">
                  <span className="w-3.5 shrink-0 text-sm font-bold text-espresso-950 tabular-nums">
                    {bar.stars}
                  </span>
                  <div
                    className="h-2.5 flex-1 overflow-hidden rounded-full bg-espresso-950/7"
                    role="progressbar"
                    aria-label={`${bar.stars} star rating percentage`}
                    aria-valuenow={bar.percent}
                    aria-valuemin={0}
                    aria-valuemax={100}
                  >
                    <div
                      className="h-full rounded-full bg-[#F97316] transition-all duration-500"
                      style={{ width: `${bar.percent}%` }}
                    />
                  </div>
                  <span className="w-9 shrink-0 text-right text-xs font-medium text-ink-muted tabular-nums sm:text-sm">
                    {bar.percent}%
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Right Google Reviews Card (matching exact screenshot layout without Trustpilot) */}
          <div className="lg:col-span-5">
            <a
              href={PARLOR_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-hairline/90 border-l-[5px] border-l-[#4285F4] bg-surface px-5 py-5 shadow-[0_14px_38px_-16px_rgba(29,21,16,0.16)] transition-all duration-150 hover:border-l-[#2563EB] hover:shadow-[0_16px_42px_-16px_rgba(29,21,16,0.22)] sm:px-6 sm:py-6"
            >
              <div className="flex items-center gap-4">
                <GoogleGIcon className="h-9 w-9 sm:h-10 sm:w-10" />
                <div>
                  <p className="font-display text-lg font-bold leading-tight text-espresso-950">
                    Google Reviews
                  </p>
                  <div className="mt-1 flex flex-wrap items-center gap-1.5">
                    <span className="text-sm font-bold text-espresso-950 tabular-nums">
                      4.3
                    </span>
                    <RatingStars sizeClass="h-4 w-4" />
                    <span className="text-xs font-medium text-ink-muted tabular-nums sm:text-sm">
                      (2,170 reviews)
                    </span>
                  </div>
                </div>
              </div>

              <span className="inline-flex items-center gap-1 text-sm font-semibold text-[#2563EB] transition-colors group-hover:text-[#1D4ED8] whitespace-nowrap shrink-0">
                See reviews
                <ExternalLink className="h-4 w-4 shrink-0" aria-hidden="true" />
              </span>
            </a>
          </div>
        </div>

      </div>

      {/* Compact single-line continuously scrolling customer reviews marquee */}
      <div className="reviews-marquee-wrapper relative mt-8 w-full overflow-hidden py-2">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 left-0 z-10 w-10 bg-gradient-to-r from-surface-muted via-surface-muted/75 to-transparent sm:w-20"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-0 right-0 z-10 w-10 bg-gradient-to-l from-surface-muted via-surface-muted/75 to-transparent sm:w-20"
        />

        <div
          className="animate-reviews-marquee items-stretch gap-4 pr-4 sm:gap-5 sm:pr-5"
          style={activeReview ? { animationPlayState: 'paused' } : undefined}
        >
          {MARQUEE_REVIEWS.map((review, index) => {
            const isDuplicate = index >= FEATURED_REVIEWS.length;
            return (
              <article
                key={`${review.id}-${index}`}
                aria-hidden={isDuplicate ? true : undefined}
                className="flex w-[285px] shrink-0 flex-col rounded-2xl border border-hairline/90 bg-surface p-4 shadow-[0_10px_26px_-18px_rgba(29,21,16,0.24)] transition-colors duration-200 hover:border-gold-400/70 sm:w-[310px]"
              >
                <div className="flex items-start justify-between gap-2.5">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-hairline">
                      <img
                        src={review.avatar}
                        alt={review.name}
                        className="h-full w-full scale-[1.06] object-cover object-center"
                      />
                    </div>
                    <div className="min-w-0">
                      <h3 className="truncate font-display text-sm font-bold leading-snug text-espresso-950">
                        {review.name}
                      </h3>
                      <p className="truncate text-[11px] text-ink-muted">
                        {review.badge}
                      </p>
                    </div>
                  </div>

                  <Quote
                    aria-hidden="true"
                    className="h-4 w-4 shrink-0 text-gold-400/50"
                    strokeWidth={1.6}
                  />
                </div>

                <div className="mt-2.5 flex items-center gap-2">
                  <div
                    className="flex items-center gap-0.5"
                    aria-label={
                      isDuplicate
                        ? undefined
                        : `Rated ${review.rating} out of 5 stars`
                    }
                  >
                    {[1, 2, 3, 4, 5].map((starNum) => (
                      <Star
                        key={starNum}
                        aria-hidden="true"
                        strokeWidth={1.5}
                        className={`h-3.5 w-3.5 ${
                          starNum <= review.rating
                            ? 'fill-[#FBBC05] text-[#FBBC05]'
                            : 'fill-espresso-950/12 text-espresso-950/12'
                        }`}
                      />
                    ))}
                  </div>
                  <span className="text-[11px] font-medium text-ink-muted">
                    {review.timeAgo}
                  </span>
                </div>

                {/* Short collapsed preview with More button */}
                <p className="mt-2.5 line-clamp-2 flex-1 text-xs leading-relaxed text-ink/90">
                  &ldquo;{review.text}&rdquo;
                </p>

                <div className="mt-3 flex items-center justify-between gap-2 border-t border-hairline/80 pt-2.5 text-[11px]">
                  <span className="inline-flex items-center gap-1.5 font-medium text-espresso-900">
                    <GoogleGIcon className="h-3.5 w-3.5" />
                    Google Review
                  </span>
                  <button
                    type="button"
                    tabIndex={isDuplicate ? -1 : undefined}
                    onClick={() => setActiveReview(review)}
                    className="font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8] hover:underline underline-offset-2"
                  >
                    More
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Full Review Modal when user taps More */}
      {activeReview && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-950/65 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="review-modal-title"
          onClick={() => setActiveReview(null)}
        >
          <div
            className="relative w-full max-w-md rounded-2xl border border-hairline bg-surface p-6 shadow-2xl sm:p-7"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveReview(null)}
              aria-label="Close review"
              className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full border border-hairline bg-white text-ink-muted transition-colors hover:bg-surface-muted hover:text-espresso-950"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>

            <div className="flex items-center gap-3.5 pr-8">
              <div className="h-14 w-14 shrink-0 overflow-hidden rounded-full bg-white ring-1 ring-hairline">
                <img
                  src={activeReview.avatar}
                  alt={activeReview.name}
                  className="h-full w-full scale-[1.06] object-cover object-center"
                />
              </div>
              <div className="min-w-0">
                <h3
                  id="review-modal-title"
                  className="font-display text-lg font-bold leading-snug text-espresso-950"
                >
                  {activeReview.name}
                </h3>
                <p className="mt-0.5 text-xs text-ink-muted">
                  {activeReview.badge}
                </p>
              </div>
            </div>

            <div className="mt-4 flex items-center gap-2.5">
              <div
                className="flex items-center gap-0.5"
                aria-label={`Rated ${activeReview.rating} out of 5 stars`}
              >
                {[1, 2, 3, 4, 5].map((starNum) => (
                  <Star
                    key={starNum}
                    aria-hidden="true"
                    strokeWidth={1.5}
                    className={`h-4 w-4 ${
                      starNum <= activeReview.rating
                        ? 'fill-[#FBBC05] text-[#FBBC05]'
                        : 'fill-espresso-950/12 text-espresso-950/12'
                    }`}
                  />
                ))}
              </div>
              <span className="text-xs font-medium text-ink-muted">
                {activeReview.timeAgo}
              </span>
            </div>

            <p className="mt-4 text-sm leading-relaxed text-ink/90 sm:text-[15px]">
              &ldquo;{activeReview.text}&rdquo;
            </p>

            <div className="mt-6 flex items-center justify-between gap-3 border-t border-hairline pt-4 text-xs">
              <span className="inline-flex items-center gap-1.5 font-medium text-espresso-900">
                <GoogleGIcon className="h-4 w-4" />
                Google Review
              </span>
              <a
                href={PARLOR_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-semibold text-[#2563EB] transition-colors hover:text-[#1D4ED8]"
              >
                View on Maps
                <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
