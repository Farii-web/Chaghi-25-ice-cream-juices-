import {
  ChevronLeft,
  ChevronRight,
  Phone,
  Users,
  X,
  ZoomIn,
} from 'lucide-react';
import { useEffect, useState } from 'react';
import { PARLOR_INFO } from '../data/parlorData';
import { WhatsAppIcon } from './WhatsAppIcon';

const FAMILY_HALL_POINTS = [
  {
    index: '01',
    title: 'Dedicated Family Seating',
    description:
      'A separate glass-front hall reserved exclusively for families, kept apart from the main counter.',
  },
  {
    index: '02',
    title: 'Cushioned Booth Benches',
    description:
      'Bright red cushioned booths with Chaghi 25 wood-panel branding designed for relaxed group visits.',
  },
  {
    index: '03',
    title: 'Attentive Indoor Service',
    description:
      'Helpful uniformed staff serving fresh juices, ice cream, and milk shakes right at your table.',
  },
] as const;

interface InteriorPhoto {
  id: string;
  index: string;
  title: string;
  caption: string;
  imageUrl: string;
  positionClass: string;
}

const INTERIOR_PHOTOS: InteriorPhoto[] = [
  {
    id: 'hall_entrance',
    index: '01',
    title: 'Separate Family Hall Entrance',
    caption: 'Private glass-front entrance with gold FAMILY HALL signage',
    imageUrl: PARLOR_INFO.familyHallImage,
    positionClass: 'object-center',
  },
  {
    id: 'seating_booths',
    index: '02',
    title: 'Chaghi 25 Seating Booths',
    caption: 'Comfortable red cushioned benches with warm wood-panel interiors',
    imageUrl: PARLOR_INFO.seatingBoothImage,
    positionClass: 'object-center',
  },
  {
    id: 'parlor_staff',
    index: '03',
    title: 'Friendly Parlor Service',
    caption: 'Uniformed Chaghi 25 staff ready to serve families inside',
    imageUrl: PARLOR_INFO.staffHallImage,
    positionClass: 'object-[center_22%]',
  },
];

export function FamilyHallSection() {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [brokenImages, setBrokenImages] = useState<Record<string, boolean>>({});

  useEffect(() => {
    if (lightboxIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setLightboxIndex(null);
      if (e.key === 'ArrowRight')
        setLightboxIndex((prev) =>
          prev === null ? null : (prev + 1) % INTERIOR_PHOTOS.length
        );
      if (e.key === 'ArrowLeft')
        setLightboxIndex((prev) =>
          prev === null
            ? null
            : (prev - 1 + INTERIOR_PHOTOS.length) % INTERIOR_PHOTOS.length
        );
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [lightboxIndex]);

  const activePhoto =
    lightboxIndex !== null ? INTERIOR_PHOTOS[lightboxIndex] : null;

  const renderFrame = (photoIndex: number, className: string, isHero = false) => {
    const photo = INTERIOR_PHOTOS[photoIndex];
    const hasError = brokenImages[photo.id];

    return (
      <button
        key={photo.id}
        type="button"
        onClick={() => setLightboxIndex(photoIndex)}
        aria-label={`View full photo: ${photo.title}`}
        className={`group relative overflow-hidden rounded-3xl border border-canvas/15 bg-espresso-950 text-left shadow-[0_16px_44px_rgba(0,0,0,0.32)] transition-all duration-300 hover:border-gold-400/55 hover:shadow-[0_22px_54px_rgba(0,0,0,0.45)] focus-visible:outline-gold-400 ${className}`}
      >
        {!hasError ? (
          <img
            src={photo.imageUrl}
            alt={photo.title}
            referrerPolicy="no-referrer"
            onError={() =>
              setBrokenImages((prev) => ({ ...prev, [photo.id]: true }))
            }
            className={`h-full w-full object-cover ${photo.positionClass} transition-transform duration-500 ease-out group-hover:scale-[1.04]`}
          />
        ) : (
          <div className="flex h-full min-h-[240px] w-full flex-col items-center justify-center gap-2 p-6 text-center text-canvas/75">
            <Users className="h-8 w-8 text-gold-400" aria-hidden="true" />
            <p className="font-display text-base font-bold text-canvas">
              {photo.title}
            </p>
          </div>
        )}

        {/* Measured gradient scrim for crisp readable overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso-950/92 via-espresso-950/20 to-espresso-950/15 transition-opacity duration-300 group-hover:from-espresso-950/95"
        />

        {/* Top subtle zoom affordance */}
        <div className="absolute right-4 top-4 inline-flex h-9 w-9 items-center justify-center rounded-full border border-canvas/20 bg-espresso-950/55 text-canvas backdrop-blur-md transition-all duration-200 group-hover:border-gold-400/60 group-hover:bg-gold-400 group-hover:text-espresso-950">
          <ZoomIn className="h-4 w-4" aria-hidden="true" />
        </div>

        {/* Bottom frosted glass editorial caption panel */}
        <div className="absolute inset-x-3 bottom-3 rounded-2xl border border-canvas/15 bg-espresso-950/55 px-4 py-3 backdrop-blur-md sm:inset-x-4 sm:bottom-4 sm:px-5 sm:py-3.5">
          <div className="flex items-baseline justify-between gap-3">
            <span className="text-xs font-semibold tracking-wider text-gold-400 tabular-nums">
              {photo.index}.
            </span>
            <h3
              className={`min-w-0 flex-1 font-display font-bold text-canvas ${
                isHero ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
              }`}
            >
              {photo.title}
            </h3>
          </div>
          <p className="mt-1 pl-7 text-xs leading-relaxed text-canvas/80">
            {photo.caption}
          </p>
        </div>
      </button>
    );
  };

  return (
    <section
      id="family-hall"
      className="relative w-full overflow-hidden bg-espresso-900 py-16 text-canvas sm:py-20 lg:py-24"
    >
      {/* Subtle warm ambient glow behind the bento showcase */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-gold-400/8 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 bottom-12 h-80 w-80 rounded-full bg-gold-500/6 blur-3xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {/* Top Editorial Header Row */}
        <div className="flex flex-col justify-between gap-6 border-b border-canvas/15 pb-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-gold-400">Family Seating</p>
            <h2
              className="mt-2 font-display font-bold tracking-tight text-canvas leading-tight"
              style={{ fontSize: 'clamp(1.9rem, 3.2vw, 2.75rem)' }}
            >
              A separate Family Hall designed for peaceful visits
            </h2>
            <p className="mt-3 text-base leading-relaxed text-canvas/80">
              Enjoy privacy, comfortable red cushioned booths, and attentive staff
              service completely separate from the main counter.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href={PARLOR_INFO.whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-[#1EBE5D] whitespace-nowrap"
            >
              <WhatsAppIcon className="h-4 w-4" />
              WhatsApp
            </a>
            <a
              href={`tel:${PARLOR_INFO.phoneRaw}`}
              className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-espresso-950 transition-colors duration-150 hover:bg-gold-500 whitespace-nowrap"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              Call {PARLOR_INFO.phoneDisplay}
            </a>
          </div>
        </div>

        {/* Asymmetric Editorial Bento Photo Showcase (zero duplicate images) */}
        <div className="mt-10 grid grid-cols-1 gap-5 lg:grid-cols-12 lg:gap-6">
          {/* Tall Left Feature Frame: Family Hall Entrance */}
          <div className="lg:col-span-6">
            {renderFrame(0, 'h-[340px] w-full sm:h-[420px] lg:h-full lg:min-h-[540px]', true)}
          </div>

          {/* Right Stacked Pair: Seating Booths (top) + Staff Service (bottom 16:9) */}
          <div className="flex flex-col gap-5 lg:col-span-6 lg:gap-6">
            {renderFrame(1, 'aspect-[16/10] w-full')}
            {renderFrame(2, 'aspect-[16/9] w-full')}
          </div>
        </div>

        {/* Clean 3-Column Feature Strip below the showcase */}
        <div className="mt-10 grid grid-cols-1 gap-6 border-t border-canvas/15 pt-8 sm:grid-cols-3 lg:gap-8">
          {FAMILY_HALL_POINTS.map((point) => (
            <div key={point.index}>
              <p className="text-xs font-semibold text-gold-400 tabular-nums">
                {point.index}.
              </p>
              <h3 className="mt-1.5 font-display text-lg font-bold text-canvas">
                {point.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-canvas/75">
                {point.description}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Full-size Interior Photo Lightbox with Prev/Next navigation */}
      {activePhoto && lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-950/92 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label={activePhoto.title}
          onClick={(e) => {
            if (e.target === e.currentTarget) setLightboxIndex(null);
          }}
        >
          <div className="relative w-full max-w-4xl overflow-hidden rounded-3xl border border-canvas/15 bg-espresso-900 shadow-2xl">
            <div className="flex items-center justify-between gap-4 border-b border-canvas/15 px-5 py-3.5">
              <div>
                <h4 className="font-display text-lg font-bold text-canvas">
                  <span className="mr-2 text-sm text-gold-400 tabular-nums">
                    {activePhoto.index}.
                  </span>
                  {activePhoto.title}
                </h4>
                <p className="text-xs text-canvas/70">{activePhoto.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close photo preview"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-canvas/80 hover:bg-canvas/10 hover:text-canvas"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="relative bg-espresso-950 p-3 sm:p-5">
              <img
                src={activePhoto.imageUrl}
                alt={activePhoto.title}
                referrerPolicy="no-referrer"
                className="mx-auto max-h-[72vh] w-auto rounded-xl object-contain"
              />

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex(
                    (lightboxIndex - 1 + INTERIOR_PHOTOS.length) %
                      INTERIOR_PHOTOS.length
                  )
                }
                aria-label="Previous photo"
                className="absolute left-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-canvas/20 bg-espresso-950/75 text-canvas backdrop-blur-md transition-colors hover:bg-gold-400 hover:text-espresso-950 sm:left-5"
              >
                <ChevronLeft className="h-5 w-5" aria-hidden="true" />
              </button>

              <button
                type="button"
                onClick={() =>
                  setLightboxIndex((lightboxIndex + 1) % INTERIOR_PHOTOS.length)
                }
                aria-label="Next photo"
                className="absolute right-3 top-1/2 -translate-y-1/2 inline-flex h-10 w-10 items-center justify-center rounded-full border border-canvas/20 bg-espresso-950/75 text-canvas backdrop-blur-md transition-colors hover:bg-gold-400 hover:text-espresso-950 sm:right-5"
              >
                <ChevronRight className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
