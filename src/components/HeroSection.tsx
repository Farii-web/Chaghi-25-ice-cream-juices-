import { ArrowDownRight, ExternalLink, MapPin } from 'lucide-react';
import { useState } from 'react';
import { PARLOR_INFO } from '../data/parlorData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function HeroSection() {
  const [imageError, setImageError] = useState(false);

  return (
    <section id="home" className="w-full">
      {/* Full-bleed hero banner with Chaghi 25 shop photo as background */}
      <div className="relative flex min-h-[500px] w-full items-center overflow-hidden bg-espresso-950 sm:min-h-[560px] lg:min-h-[620px]">
        {!imageError ? (
          <img
            src={PARLOR_INFO.shopImage}
            alt="Exterior storefront of Chaghi 25 Ice Cream & Juices Parlor on Kotwali Road, opposite GC University, Faisalabad"
            referrerPolicy="no-referrer"
            onError={() => setImageError(true)}
            className="absolute inset-0 h-full w-full object-cover object-[center_35%]"
          />
        ) : (
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-br from-espresso-950 via-espresso-900 to-espresso-800"
          />
        )}

        {/* Measured espresso chocolate gradient scrims for crisp text legibility */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-espresso-950/92 via-espresso-950/76 to-espresso-950/38"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-espresso-950/85 via-transparent to-espresso-950/40"
        />

        {/* Foreground content positioned cleanly over the background photo */}
        <div className="relative z-10 mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24">
          <div className="max-w-2xl">
            <a
              href={PARLOR_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-sm font-semibold tracking-wide text-gold-400 underline decoration-gold-400/50 underline-offset-4 transition-colors hover:text-gold-500 hover:decoration-gold-500"
            >
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>
                Opposite GC University <span aria-hidden="true">·</span> Kotwali Rd, Faisalabad
              </span>
              <ExternalLink className="h-3.5 w-3.5 shrink-0 opacity-85" aria-hidden="true" />
            </a>

            <h1
              className="mt-4 font-display font-bold tracking-tight text-canvas leading-[1.08]"
              style={{ fontSize: 'clamp(2.25rem, 4.6vw, 3.85rem)' }}
            >
              {PARLOR_INFO.name}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-canvas/90 sm:text-lg">
              Welcome to our ice cream and fresh juice parlor in Santpura, Faisalabad.
              Enjoy fresh drinks and ice cream at the main counter, or relax comfortably
              in our separate Family Hall.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#menu"
                className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-gold-400 px-6 py-3 text-sm font-semibold text-espresso-950 shadow-lg transition-colors duration-150 hover:bg-gold-500 whitespace-nowrap shrink-0"
              >
                Explore Menu
                <ArrowDownRight className="h-4 w-4" aria-hidden="true" />
              </a>

              <a
                href={PARLOR_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Contact Chaghi 25 on WhatsApp at ${PARLOR_INFO.phoneDisplay}`}
                className="inline-flex min-h-[46px] items-center gap-2 px-3 py-3 text-sm font-semibold text-canvas transition-colors duration-150 hover:text-[#25D366] whitespace-nowrap shrink-0 tabular-nums"
              >
                <WhatsAppIcon className="h-[18px] w-[18px] shrink-0 text-[#25D366]" />
                <span className="underline decoration-[#25D366]/80 underline-offset-4">
                  {PARLOR_INFO.phoneDisplay}
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Full-width 4-column info strip below the hero banner */}
      <div className="border-b border-hairline bg-canvas">
        <div className="mx-auto grid max-w-6xl grid-cols-1 gap-6 px-4 py-6 sm:grid-cols-2 sm:px-6 lg:grid-cols-4 lg:gap-8 lg:px-8">
          <div>
            <p className="text-xs font-medium text-ink-muted">Location</p>
            <a
              href={PARLOR_INFO.mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-1 inline-flex items-center gap-1 text-sm font-semibold text-espresso-900 underline decoration-cobalt-600/45 underline-offset-2 transition-colors hover:text-cobalt-700"
            >
              <MapPin className="h-3.5 w-3.5 shrink-0 text-cobalt-700" aria-hidden="true" />
              <span>Opposite GC University, Kotwali Rd</span>
            </a>
          </div>

          <div>
            <p className="text-xs font-medium text-ink-muted">Seating</p>
            <p className="mt-1 text-sm font-semibold text-espresso-900">
              Separate Family Hall
            </p>
          </div>

          <div>
            <p className="text-xs font-medium text-ink-muted">Phone Number</p>
            <a
              href={`tel:${PARLOR_INFO.phoneRaw}`}
              className="mt-1 inline-block text-sm font-semibold text-espresso-900 tabular-nums hover:text-cobalt-700 transition-colors"
            >
              {PARLOR_INFO.phoneDisplay}
            </a>
          </div>

          <div>
            <p className="text-xs font-medium text-ink-muted">Specialties</p>
            <p className="mt-1 text-sm font-semibold text-espresso-900">
              Ice Cream, Juices &amp; Milk Shakes
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
