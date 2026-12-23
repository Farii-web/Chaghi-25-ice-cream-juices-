import { Phone } from 'lucide-react';
import { PARLOR_INFO } from '../data/parlorData';
import { WhatsAppIcon } from './WhatsAppIcon';

export function FloatingActions() {
  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      <a
        href={`tel:${PARLOR_INFO.phoneRaw}`}
        aria-label={`Call ${PARLOR_INFO.name} at ${PARLOR_INFO.phoneDisplay}`}
        className="flex h-12 w-12 items-center justify-center rounded-full border-2 border-gold-400 bg-espresso-950/95 text-gold-400 shadow-[0_10px_24px_rgba(0,0,0,0.4)] backdrop-blur-sm transition-all duration-150 hover:scale-105 hover:bg-espresso-900 sm:h-[54px] sm:w-[54px]"
      >
        <Phone className="h-5 w-5 sm:h-[22px] sm:w-[22px]" aria-hidden="true" />
      </a>

      <a
        href={PARLOR_INFO.whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="WhatsApp Booking"
        className="inline-flex h-12 items-center gap-2.5 rounded-full bg-[#25D366] px-5 text-xs font-extrabold uppercase tracking-wider text-white shadow-[0_10px_26px_rgba(0,0,0,0.35)] transition-all duration-150 hover:scale-[1.03] hover:bg-[#1EB958] sm:h-[52px] sm:px-6 sm:text-[13px]"
      >
        <WhatsAppIcon className="h-5 w-5 shrink-0 text-white" />
        <span className="leading-none">WhatsApp Booking</span>
      </a>
    </div>
  );
}
