import { ArrowDownRight, ChevronLeft, ChevronRight, Phone, X } from 'lucide-react';
import { TouchEvent, useCallback, useEffect, useRef, useState } from 'react';
import { MenuCategory, PARLOR_INFO } from '../data/parlorData';
import { WhatsAppIcon } from './WhatsAppIcon';

interface SpotlightSlide {
  id: string;
  title: string;
  urduTitle: string;
  subtitle: string;
  priceLabel: string;
  imageUrl: string;
  category?: MenuCategory;
  isShop?: boolean;
}

const SPOTLIGHT_SLIDES: SpotlightSlide[] = [
  {
    id: 'spot_mango_ic',
    title: 'Mango Ice Cream',
    urduTitle: 'مینگو آئس کریم',
    subtitle: 'Golden creamy scoops · Sugar Free option available',
    priceLabel: 'Rs. 140 / 180 / 220',
    imageUrl: '/src/assets/images/glass_cup_mango_1798009582284.jpg',
    category: MenuCategory.ICE_CREAM,
  },
  {
    id: 'spot_parlor',
    title: 'Chaghi 25 Parlor',
    urduTitle: 'چاغی 25 آئس کریم اینڈ جوس',
    subtitle: 'Opposite GC University · Santpura, Faisalabad',
    priceLabel: 'Main Entrance',
    imageUrl: PARLOR_INFO.shopImage,
    isShop: true,
  },
  {
    id: 'spot_family_hall',
    title: 'Separate Family Hall',
    urduTitle: 'علیحدہ فیملی ہال',
    subtitle: 'Private glass-front seating exclusively for families',
    priceLabel: 'Dedicated Entrance',
    imageUrl: PARLOR_INFO.familyHallImage,
    isShop: true,
  },
  {
    id: 'spot_seating_booth',
    title: 'Cozy Seating Booths',
    urduTitle: 'فیملی بیٹھنے کے بنچ',
    subtitle: 'Comfortable cushioned red benches inside Chaghi 25',
    priceLabel: 'Indoor Seating',
    imageUrl: PARLOR_INFO.seatingBoothImage,
    isShop: true,
  },
  {
    id: 'spot_staff',
    title: 'Friendly Parlor Team',
    urduTitle: 'خوش اخلاق اسٹاف سروس',
    subtitle: 'Attentive uniformed service right at your table',
    priceLabel: 'In-Hall Service',
    imageUrl: PARLOR_INFO.staffHallImage,
    isShop: true,
  },
  {
    id: 'spot_anar',
    title: 'Pomegranate Red Juice',
    urduTitle: 'انار سرخ جوس',
    subtitle: 'Freshly pressed ruby anar juice served chilled',
    priceLabel: 'Rs. 600',
    imageUrl: '/src/assets/images/glass_juice_anar_1798009657092.jpg',
    category: MenuCategory.FRESH_JUICES,
  },
  {
    id: 'spot_strawberry_ic',
    title: 'Wild Strawberry',
    urduTitle: 'وائلڈ اسٹرابیری',
    subtitle: 'Velvety berry scoops & Special Cup available',
    priceLabel: 'Rs. 140 / 180 / 220',
    imageUrl: '/src/assets/images/glass_cup_strawberry_1798009582573.jpg',
    category: MenuCategory.ICE_CREAM,
  },
  {
    id: 'spot_orange_juice',
    title: 'Fresh Orange Juice',
    urduTitle: 'فریش کینو جوس',
    subtitle: 'Pressed fresh with natural chilled citrus pulp',
    priceLabel: 'Rs. 400',
    imageUrl: '/src/assets/images/glass_juice_orange_1798009657693.jpg',
    category: MenuCategory.FRESH_JUICES,
  },
  {
    id: 'spot_milkshake',
    title: 'Creamy Milk Shakes',
    urduTitle: 'ملک شیک',
    subtitle: '16 thick blended flavors including Chaghi Shake',
    priceLabel: 'Rs. 300 – 350',
    imageUrl: '/src/assets/images/glass_shake_creamy_signature_1798009731076.jpg',
    category: MenuCategory.MILK_SHAKES,
  },
  {
    id: 'spot_kulfa',
    title: 'Lahore Kulfa & Pista',
    urduTitle: 'لاہوری قلفہ اور پستہ',
    subtitle: 'Traditional rich nutted ice cream parlor classic',
    priceLabel: 'Rs. 140 / 180 / 220',
    imageUrl: '/src/assets/images/glass_cup_pista_kulfa_1798009581135.jpg',
    category: MenuCategory.ICE_CREAM,
  },
];

export function SpotlightCarousel() {
  const [activeIndex, setActiveIndex] = useState(1);
  const [isPaused, setIsPaused] = useState(false);
  const [selectedSlide, setSelectedSlide] = useState<SpotlightSlide | null>(null);
  const touchStartX = useRef<number | null>(null);

  const count = SPOTLIGHT_SLIDES.length;

  const goPrev = useCallback(() => {
    setActiveIndex((prev) => (prev - 1 + count) % count);
  }, [count]);

  const goNext = useCallback(() => {
    setActiveIndex((prev) => (prev + 1) % count);
  }, [count]);

  // Smooth gentle auto-advance paused on hover, modal open, or reduced motion
  useEffect(() => {
    if (isPaused || selectedSlide) return;
    const prefersReduced =
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const timer = window.setInterval(goNext, 5200);
    return () => window.clearInterval(timer);
  }, [isPaused, selectedSlide, goNext]);

  useEffect(() => {
    if (!selectedSlide) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelectedSlide(null);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [selectedSlide]);

  const handleTouchStart = (e: TouchEvent<HTMLDivElement>) => {
    touchStartX.current = e.touches[0].clientX;
  };

  const handleTouchEnd = (e: TouchEvent<HTMLDivElement>) => {
    if (touchStartX.current === null) return;
    const deltaX = e.changedTouches[0].clientX - touchStartX.current;
    if (deltaX > 42) goPrev();
    else if (deltaX < -42) goNext();
    touchStartX.current = null;
  };

  const prevIndex = (activeIndex - 1 + count) % count;
  const nextIndex = (activeIndex + 1) % count;

  const displayedSlots = [
    { index: prevIndex, position: 'left' as const },
    { index: activeIndex, position: 'center' as const },
    { index: nextIndex, position: 'right' as const },
  ];

  return (
    <section
      aria-label="Parlor highlights showcase"
      className="mx-auto max-w-6xl px-4 pb-6 pt-14 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20"
    >
      <div className="text-center">
        <p className="text-sm font-medium text-ink-muted">Featured Highlights</p>
        <h2
          className="mt-2 font-display font-bold tracking-tight text-espresso-900"
          style={{ fontSize: 'clamp(1.75rem, 3vw, 2.35rem)' }}
        >
          Inside Chaghi 25 &amp; favorites
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Tap any card to explore <span aria-hidden="true">·</span> Use arrows or swipe to browse
        </p>
      </div>

      {/* 3-card elevated portrait coverflow carousel */}
      <div
        className="relative mt-8 flex items-center justify-center sm:mt-10"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
      >
        {/* Left Arrow */}
        <button
          type="button"
          onClick={goPrev}
          aria-label="Previous highlight"
          className="absolute left-0 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-espresso-900 shadow-md transition-transform duration-150 hover:scale-105 hover:border-espresso-900 sm:left-2 lg:left-4"
        >
          <ChevronLeft className="h-5 w-5" aria-hidden="true" />
        </button>

        {/* Cards Row */}
        <div className="flex w-full items-center justify-center gap-4 px-12 sm:gap-6 sm:px-16 lg:gap-8">
          {displayedSlots.map(({ index, position }) => {
            const slide = SPOTLIGHT_SLIDES[index];
            const isCenter = position === 'center';

            return (
              <button
                key={`${slide.id}_${position}`}
                type="button"
                onClick={() => {
                  if (isCenter) setSelectedSlide(slide);
                  else setActiveIndex(index);
                }}
                aria-label={
                  isCenter
                    ? `View details for ${slide.title}`
                    : `Show ${slide.title}`
                }
                className={`group relative overflow-hidden rounded-3xl bg-espresso-900 text-left transition-all duration-300 ease-out focus-visible:ring-2 focus-visible:ring-cobalt-600 ${
                  isCenter
                    ? 'z-10 h-[360px] w-[260px] shrink-0 scale-100 border border-espresso-700/30 shadow-2xl sm:h-[430px] sm:w-[300px] lg:h-[460px] lg:w-[330px]'
                    : 'hidden h-[290px] w-[210px] shrink-0 scale-95 opacity-75 border border-hairline shadow-lg hover:opacity-95 md:block lg:h-[340px] lg:w-[245px]'
                }`}
              >
                <img
                  src={slide.imageUrl}
                  alt={slide.title}
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                />

                {/* Measured gradient scrim for crisp readable text */}
                <div
                  aria-hidden="true"
                  className={`absolute inset-0 transition-opacity duration-300 ${
                    isCenter
                      ? 'bg-gradient-to-t from-espresso-950/90 via-espresso-950/25 to-transparent'
                      : 'bg-gradient-to-t from-espresso-950/80 via-espresso-950/20 to-transparent'
                  }`}
                />

                <div className={`absolute inset-x-0 bottom-0 ${isCenter ? 'p-5 sm:p-6' : 'p-4'}`}>
                  <p className={`font-semibold text-gold-400 tabular-nums ${isCenter ? 'text-xs' : 'text-[11px]'}`}>
                    {slide.priceLabel}
                  </p>
                  <h3
                    className={`mt-1 font-display font-bold text-canvas leading-tight ${
                      isCenter ? 'text-xl sm:text-2xl' : 'text-base'
                    }`}
                  >
                    {slide.title}
                  </h3>
                  {isCenter && (
                    <>
                      <p
                        dir="rtl"
                        className="mt-0.5 font-urdu text-sm font-medium text-canvas/85"
                      >
                        {slide.urduTitle}
                      </p>
                      <p className="mt-2 text-xs leading-relaxed text-canvas/80">
                        {slide.subtitle}
                      </p>
                    </>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Right Arrow */}
        <button
          type="button"
          onClick={goNext}
          aria-label="Next highlight"
          className="absolute right-0 z-20 inline-flex h-11 w-11 items-center justify-center rounded-full border border-hairline bg-surface text-espresso-900 shadow-md transition-transform duration-150 hover:scale-105 hover:border-espresso-900 sm:right-2 lg:right-4"
        >
          <ChevronRight className="h-5 w-5" aria-hidden="true" />
        </button>
      </div>

      {/* Pagination indicator dots */}
      <div
        className="mt-7 flex items-center justify-center gap-2"
        role="tablist"
        aria-label="Choose highlight slide"
      >
        {SPOTLIGHT_SLIDES.map((slide, idx) => {
          const isCurrent = idx === activeIndex;
          return (
            <button
              key={slide.id}
              type="button"
              role="tab"
              aria-selected={isCurrent}
              aria-label={`Slide ${idx + 1}: ${slide.title}`}
              onClick={() => setActiveIndex(idx)}
              className={`h-2 rounded-full transition-all duration-200 ${
                isCurrent
                  ? 'w-7 bg-espresso-900'
                  : 'w-2 bg-espresso-900/25 hover:bg-espresso-900/50'
              }`}
            />
          );
        })}
      </div>

      {/* Spotlight Preview Modal */}
      {selectedSlide && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-espresso-950/75 p-4 backdrop-blur-[2px]"
          role="dialog"
          aria-modal="true"
          aria-labelledby="spotlight-modal-title"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedSlide(null);
          }}
        >
          <div className="relative w-full max-w-md overflow-hidden rounded-2xl border border-hairline bg-surface shadow-2xl">
            <div className="relative aspect-[4/3] w-full bg-espresso-900">
              <img
                src={selectedSlide.imageUrl}
                alt={selectedSlide.title}
                referrerPolicy="no-referrer"
                className="h-full w-full object-cover"
              />
              <button
                type="button"
                onClick={() => setSelectedSlide(null)}
                aria-label="Close highlight preview"
                className="absolute right-3 top-3 inline-flex h-9 w-9 items-center justify-center rounded-full bg-espresso-950/75 text-canvas transition-colors hover:bg-espresso-950"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="p-6">
              <p className="text-xs font-semibold text-gold-600 tabular-nums">
                {selectedSlide.priceLabel}
              </p>
              <div className="mt-1 flex items-baseline justify-between gap-3">
                <h4
                  id="spotlight-modal-title"
                  className="font-display text-2xl font-bold text-espresso-900"
                >
                  {selectedSlide.title}
                </h4>
                <span
                  dir="rtl"
                  className="font-urdu text-base font-semibold text-espresso-700"
                >
                  {selectedSlide.urduTitle}
                </span>
              </div>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                {selectedSlide.subtitle}
              </p>

              <div className="mt-6 flex items-center gap-3">
                <a
                  href={selectedSlide.isShop ? '#family-hall' : '#menu'}
                  onClick={() => setSelectedSlide(null)}
                  className="inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-lg bg-espresso-900 px-4 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-espresso-700"
                >
                  {selectedSlide.isShop ? 'See Family Hall' : 'View Full Menu'}
                  <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={PARLOR_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`WhatsApp ${PARLOR_INFO.phoneDisplay}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#1EBE5D]"
                >
                  <WhatsAppIcon className="h-4 w-4" />
                  WhatsApp
                </a>
                <a
                  href={`tel:${PARLOR_INFO.phoneRaw}`}
                  className="inline-flex min-h-[44px] items-center justify-center gap-1.5 rounded-lg border border-hairline px-4 py-2.5 text-sm font-semibold text-espresso-900 transition-colors hover:bg-surface-muted"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  Call
                </a>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
