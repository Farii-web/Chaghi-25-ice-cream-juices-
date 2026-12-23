import { Menu, Phone, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { PARLOR_INFO } from '../data/parlorData';

const NAV_LINKS = [
  { href: '#home', label: 'Home' },
  { href: '#menu', label: 'Menu' },
  { href: '#family-hall', label: 'Family Hall' },
  { href: '#location', label: 'Location' },
  { href: '#contact', label: 'Contact' },
] as const;

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeHash, setActiveHash] = useState('#home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 12);

      const sectionIds = ['contact', 'location', 'family-hall', 'menu', 'home'];
      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            setActiveHash(`#${id}`);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const handleNavClick = (href: string) => {
    setActiveHash(href);
    setMobileOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-colors duration-200 border-b ${
        scrolled
          ? 'bg-canvas/95 backdrop-blur-sm border-hairline'
          : 'bg-canvas border-transparent'
      }`}
    >
      <div className="mx-auto flex h-20 max-w-6xl items-center justify-between gap-8 px-4 sm:h-[88px] sm:px-6 lg:px-8">
        {/* Zone 1: Refined luxury Chaghi 25 emblem + serif wordmark lockup */}
        <a
          href="#home"
          onClick={() => handleNavClick('#home')}
          aria-label={PARLOR_INFO.name}
          className="group inline-flex items-center gap-3 whitespace-nowrap shrink-0"
        >
          {/* Minimal espresso-and-gold medallion crest with small ice cream cups */}
          <span
            aria-hidden="true"
            className="relative flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-[#23140C] via-[#3A2316] to-[#593621] shadow-[0_4px_14px_rgba(29,21,16,0.28)] ring-2 ring-gold-400/75 ring-offset-2 ring-offset-canvas transition-transform duration-200 group-hover:scale-105 sm:h-12 sm:w-12"
          >
            <svg
              viewBox="0 0 36 36"
              fill="none"
              className="h-7 w-7 sm:h-8 sm:w-8"
            >
              <defs>
                <linearGradient id="cupGold" x1="12" y1="8" x2="29" y2="30" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#FBE5B4" />
                  <stop offset="55%" stopColor="#E0AE59" />
                  <stop offset="100%" stopColor="#B87A2B" />
                </linearGradient>
                <linearGradient id="cupGoldBack" x1="6" y1="12" x2="17" y2="28" gradientUnits="userSpaceOnUse">
                  <stop offset="0%" stopColor="#E7BF78" />
                  <stop offset="100%" stopColor="#A96F24" />
                </linearGradient>
              </defs>

              {/* Back smaller ice cream cup (left) */}
              <circle cx="11.5" cy="14.5" r="3.4" fill="#F6E2B8" />
              <path
                d="M7 16.8H16C15.5 21 13.7 23.2 11.5 23.2C9.3 23.2 7.5 21 7 16.8Z"
                fill="url(#cupGoldBack)"
              />
              <path
                d="M11.5 23.2V25.5M9.1 25.8H13.9"
                stroke="#E5B96F"
                strokeWidth="1.4"
                strokeLinecap="round"
              />

              {/* Tiny dessert spoon peeking from front cup */}
              <path
                d="M25.5 13L29.6 8.6"
                stroke="#F6DAA0"
                strokeWidth="1.5"
                strokeLinecap="round"
              />

              {/* Front main ice cream cup (right) — twin scoops */}
              <circle cx="20.2" cy="15.2" r="3.6" fill="#E9BE73" />
              <circle cx="24.2" cy="14.6" r="3.5" fill="#FFF3D9" />
              <circle cx="22.1" cy="11.3" r="3.1" fill="#F7E1B2" />
              {/* Tiny pearl/cherry accent */}
              <circle cx="22.1" cy="7.6" r="1.3" fill="#FFF3D9" />

              {/* Cup rim */}
              <rect
                x="15.2"
                y="16.4"
                width="13.8"
                height="2.1"
                rx="1.05"
                fill="#FBE5B4"
              />

              {/* Flared ice cream cup bowl */}
              <path
                d="M16 18.5H28.2C27.5 23.2 25.2 25.7 22.1 25.7C19 25.7 16.7 23.2 16 18.5Z"
                fill="url(#cupGold)"
              />
              {/* Subtle vertical flute accents inside cup */}
              <path
                d="M19.8 19.6L20.4 24.3M24.4 19.6L23.8 24.3"
                stroke="#462815"
                strokeWidth="0.9"
                strokeLinecap="round"
                opacity="0.45"
              />

              {/* Cup pedestal stem & base */}
              <path
                d="M22.1 25.7V28.3"
                stroke="#E5B96F"
                strokeWidth="1.8"
                strokeLinecap="round"
              />
              <path
                d="M18.4 28.6H25.8"
                stroke="url(#cupGold)"
                strokeWidth="1.9"
                strokeLinecap="round"
              />
            </svg>
          </span>

          {/* Elegant serif wordmark — no clunky boxes */}
          <span className="flex flex-col leading-none">
            <span className="flex items-baseline gap-1.5">
              <span className="font-brand italic text-[27px] font-extrabold tracking-tight text-[#24150D] transition-colors duration-200 group-hover:text-[#4A2B18] sm:text-[31px]">
                Chaghi
              </span>
              <span className="font-brand italic text-[27px] font-extrabold tracking-tight bg-gradient-to-b from-[#E5B96F] via-[#C38430] to-[#7F4A18] bg-clip-text text-transparent sm:text-[31px]">
                25
              </span>
            </span>
            <span className="mt-1 flex items-center gap-1.5">
              <span
                aria-hidden="true"
                className="h-[1px] w-4 bg-gradient-to-r from-[#C38430] to-transparent"
              />
              <span className="font-sans text-[9px] font-semibold uppercase tracking-[0.2em] text-espresso-700/85 sm:text-[9.5px]">
                Ice Cream &amp; Juices
              </span>
            </span>
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text navigation links */}
        <nav
          aria-label="Primary navigation"
          className="hidden md:flex items-center gap-8 text-[15px] font-semibold"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeHash === link.href;
            return (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`relative py-1.5 whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  isActive
                    ? 'text-espresso-900'
                    : 'text-ink-muted hover:text-espresso-900'
                }`}
              >
                {link.label}
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-0 -bottom-0.5 h-[3px] rounded-full bg-cobalt-600 transition-opacity duration-150 ${
                    isActive ? 'opacity-100' : 'opacity-0'
                  }`}
                />
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Single primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href={`tel:${PARLOR_INFO.phoneRaw}`}
            className="hidden sm:inline-flex items-center gap-2 rounded-lg bg-espresso-900 px-5 py-2.5 text-sm font-semibold text-canvas transition-colors duration-150 hover:bg-espresso-700 whitespace-nowrap shrink-0"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call Parlor
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-hairline text-espresso-900 md:hidden hover:bg-surface-muted transition-colors"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <nav
          id="mobile-nav"
          aria-label="Mobile navigation"
          className="border-t border-hairline bg-surface px-4 pb-5 pt-3 md:hidden"
        >
          <div className="flex flex-col divide-y divide-hairline">
            {NAV_LINKS.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => handleNavClick(link.href)}
                className={`py-3 text-base font-medium transition-colors ${
                  activeHash === link.href
                    ? 'text-cobalt-700'
                    : 'text-espresso-900 hover:text-cobalt-600'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>
          <a
            href={`tel:${PARLOR_INFO.phoneRaw}`}
            className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-espresso-900 px-4 py-3 text-sm font-semibold text-canvas hover:bg-espresso-700 transition-colors"
          >
            <Phone className="h-4 w-4" aria-hidden="true" />
            Call {PARLOR_INFO.phoneDisplay}
          </a>
        </nav>
      )}
    </header>
  );
}
