import { ExternalLink, MapPin, Phone } from 'lucide-react';
import { PARLOR_INFO } from '../data/parlorData';
import { WhatsAppIcon } from './WhatsAppIcon';

const FOOTER_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#family-hall', label: 'Family Hall' },
  { href: '#location', label: 'Location' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="relative w-full bg-espresso-950 text-canvas">
      {/* Single clean melting vanilla ice cream drip layer onto the dark chocolate footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none relative -mb-px w-full overflow-hidden bg-canvas leading-none"
      >
        <svg
          viewBox="0 0 1440 150"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          preserveAspectRatio="none"
          className="block h-20 w-full sm:h-28 lg:h-32"
        >
          <defs>
            {/* Silky single-layer vanilla ice cream gradient (seamless from #FBF8F3 canvas) */}
            <linearGradient id="singleIceCreamGrad" x1="720" y1="0" x2="720" y2="138" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#FBF8F3" />
              <stop offset="48%" stopColor="#FAF4EA" />
              <stop offset="100%" stopColor="#E6D5BC" />
            </linearGradient>

            {/* Soft realistic shadow cast onto the dark espresso chocolate footer */}
            <filter id="singleDripShadow" x="-2%" y="-4%" width="104%" height="145%">
              <feDropShadow dx="0" dy="5" stdDeviation="3.5" floodColor="#0B0603" floodOpacity="0.6" />
            </filter>
          </defs>

          {/* Dark espresso chocolate footer background */}
          <rect x="0" y="0" width="1440" height="150" fill="#1D1510" />

          {/* Single organic melted ice cream drip layer (wide necks, plump rounded bulbs, natural rhythm) */}
          <path
            filter="url(#singleDripShadow)"
            fill="url(#singleIceCreamGrad)"
            d="M0 0H1440V22C1422 22 1412 20 1404 34C1397 46 1401 76 1384 76C1367 76 1372 44 1363 30C1354 18 1336 18 1326 30C1316 42 1322 92 1300 92C1278 92 1286 44 1274 28C1264 16 1244 16 1232 28C1222 38 1225 60 1212 60C1199 60 1202 38 1192 28C1180 18 1160 18 1148 32C1136 46 1142 118 1118 118C1094 118 1102 48 1090 30C1078 14 1054 14 1042 28C1030 42 1034 80 1016 80C998 80 1004 42 992 28C980 16 960 18 950 30C940 42 945 104 924 104C903 104 910 44 898 28C886 14 862 16 850 30C838 44 844 64 830 64C816 64 820 42 808 28C796 16 774 16 762 32C750 48 756 130 732 130C708 130 716 48 702 30C690 14 666 16 654 30C642 44 646 84 628 84C610 84 616 44 604 28C592 14 570 16 558 30C546 44 552 112 530 112C508 112 516 44 504 28C492 14 468 16 456 30C444 44 448 68 434 68C420 68 424 44 412 28C400 14 378 16 366 32C354 48 360 122 336 122C312 122 320 48 308 30C296 14 272 16 260 30C248 44 252 82 234 82C216 82 222 42 210 28C198 16 176 16 164 30C152 44 158 106 136 106C114 106 122 44 108 28C96 14 72 16 60 30C48 44 52 72 34 72C16 72 18 38 0 32V0Z"
          />

          {/* Subtle clean glossy highlights along the longer dripping bulbs */}
          <g stroke="#FFFFFF" strokeLinecap="round" opacity="0.88">
            <path d="M126 42C125 60 124 80 131 94" strokeWidth="5" />
            <path d="M226 40C225 52 224 63 229 72" strokeWidth="3.5" />
            <path d="M326 44C325 66 323 92 332 108" strokeWidth="5.5" />
            <path d="M520 44C519 62 518 84 526 98" strokeWidth="5" />
            <path d="M620 42C619 54 619 65 624 74" strokeWidth="3.5" />
            <path d="M722 46C721 68 719 98 728 116" strokeWidth="6" />
            <path d="M914 42C913 60 912 78 920 92" strokeWidth="5" />
            <path d="M1008 42C1007 52 1007 62 1012 70" strokeWidth="3.5" />
            <path d="M1108 44C1107 66 1105 90 1114 104" strokeWidth="5.5" />
            <path d="M1292 42C1291 56 1290 70 1296 80" strokeWidth="4" />
            <path d="M1376 42C1375 51 1375 59 1380 66" strokeWidth="3.5" />
          </g>
        </svg>
      </div>

      <div className="mx-auto max-w-6xl px-4 pb-36 pt-6 sm:px-6 sm:pb-32 lg:px-8 lg:pb-32 lg:pt-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-12 lg:gap-8">
          {/* Column 1: Brand summary */}
          <div className="lg:col-span-4">
            <a
              href="#home"
              className="font-display text-2xl font-bold tracking-tight text-gold-400"
            >
              {PARLOR_INFO.shortName}
            </a>
            <p className="mt-2 text-sm font-medium text-canvas">
              {PARLOR_INFO.name}
            </p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-canvas/70">
              Serving ice cream and fresh juices opposite GC University on Kotwali
              Road, Santpura, Faisalabad — with a separate Family Hall for comfortable
              family seating.
            </p>
          </div>

          {/* Column 2: Quick navigation */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-canvas">Navigation</h3>
            <ul className="mt-4 space-y-2.5">
              {FOOTER_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-canvas/70 transition-colors hover:text-gold-400"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Exact Address & Phone */}
          <div className="lg:col-span-4">
            <h3 className="text-sm font-semibold text-canvas">Visit Our Parlor</h3>
            <ul className="mt-4 space-y-3 text-sm text-canvas/75">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-gold-400"
                  aria-hidden="true"
                />
                <a
                  href={PARLOR_INFO.mapsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="underline decoration-gold-400/40 underline-offset-2 transition-colors hover:text-gold-400 hover:decoration-gold-400"
                >
                  {PARLOR_INFO.address}
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-gold-400"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${PARLOR_INFO.phoneRaw}`}
                  className="font-medium text-canvas tabular-nums transition-colors hover:text-gold-400"
                >
                  {PARLOR_INFO.phoneRaw} ({PARLOR_INFO.phoneDisplay})
                </a>
              </li>
              <li className="flex items-center gap-2.5">
                <WhatsAppIcon className="h-4 w-4 shrink-0 text-[#25D366]" />
                <a
                  href={PARLOR_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-[#25D366] transition-colors hover:text-[#4AE382]"
                >
                  Chat on WhatsApp
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Actions */}
          <div className="lg:col-span-2">
            <h3 className="text-sm font-semibold text-canvas">Quick Actions</h3>
            <div className="mt-4 flex flex-col gap-3">
              <a
                href={PARLOR_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1EBE5D] whitespace-nowrap"
              >
                <WhatsAppIcon className="h-3.5 w-3.5" />
                WhatsApp
              </a>
              <a
                href={`tel:${PARLOR_INFO.phoneRaw}`}
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg bg-gold-400 px-4 py-2 text-xs font-semibold text-espresso-950 transition-colors hover:bg-gold-500 whitespace-nowrap"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                Call Parlor
              </a>
              <a
                href={PARLOR_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center justify-center gap-2 rounded-lg border border-canvas/20 px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:border-gold-400 hover:text-gold-400 whitespace-nowrap"
              >
                Directions
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-canvas/15 pt-6 text-xs text-canvas/60 sm:flex-row sm:items-center">
          <p>
            &copy; {year} {PARLOR_INFO.name}. All rights reserved.
          </p>
          <p>Santpura, Faisalabad · Separate Family Hall Available</p>
        </div>
      </div>
    </footer>
  );
}
