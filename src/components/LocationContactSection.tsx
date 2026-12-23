import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  MapPin,
  Phone,
  Users,
} from 'lucide-react';
import { FormEvent, useState } from 'react';
import { PARLOR_INFO } from '../data/parlorData';
import { WhatsAppIcon } from './WhatsAppIcon';

type InquiryTopic = 'Family Hall Seating' | 'Menu & Order' | 'General Inquiry';

export function LocationContactSection() {
  const [copiedField, setCopiedField] = useState<'address' | 'phone' | null>(null);

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [topic, setTopic] = useState<InquiryTopic>('Family Hall Seating');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<{ name?: string; phone?: string; message?: string }>({});
  const [submitted, setSubmitted] = useState<{
    name: string;
    phone: string;
    topic: InquiryTopic;
    message: string;
  } | null>(null);

  const copyText = async (value: string, field: 'address' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(field);
      window.setTimeout(() => setCopiedField(null), 2200);
    } catch {
      setCopiedField(null);
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const nextErrors: { name?: string; phone?: string; message?: string } = {};

    if (name.trim().length < 2) {
      nextErrors.name = 'Please enter your name.';
    }
    if (!/^[0-9+\-\s]{7,18}$/.test(phone.trim())) {
      nextErrors.phone = 'Please enter a valid phone number.';
    }
    if (message.trim().length < 5) {
      nextErrors.message = 'Please write a short message or inquiry.';
    }

    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) return;

    setSubmitted({
      name: name.trim(),
      phone: phone.trim(),
      topic,
      message: message.trim(),
    });
  };

  const resetForm = () => {
    setSubmitted(null);
    setName('');
    setPhone('');
    setTopic('Family Hall Seating');
    setMessage('');
    setErrors({});
  };

  return (
    <section
      id="location"
      className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8 lg:py-24"
    >
      {/* Direct clickable parlor map preview card */}
      <div className="mb-14 overflow-hidden rounded-2xl border border-gold-400/35 bg-espresso-900 shadow-[0_18px_42px_-18px_rgba(29,21,16,0.45)]">
        <div className="grid items-center gap-6 p-5 sm:p-7 md:grid-cols-12 md:gap-8 lg:p-8">
          {/* Exact user-provided map pin image (kept sharp at natural aspect ratio) */}
          <a
            href={PARLOR_INFO.mapsUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`Open ${PARLOR_INFO.name} location in Google Maps`}
            className="group relative mx-auto block w-full max-w-[300px] overflow-hidden rounded-xl border-2 border-gold-400/70 bg-white shadow-lg transition-transform duration-200 hover:scale-[1.02] md:col-span-5 md:max-w-[320px]"
          >
            <img
              src="/assets/aistudio/image_84d8890d.png"
              alt="Map pin showing Chaghi 25 Ice Cream & Juices Parlor on Kotwali Road opposite GC University near Al-Noor Hospital, Faisalabad"
              className="block aspect-[262/232] w-full object-cover"
            />
            <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-espresso-950/90 px-3 py-1 text-[11px] font-semibold text-gold-400 shadow-md backdrop-blur-sm transition-colors group-hover:bg-gold-400 group-hover:text-espresso-950">
              Open Map
              <ExternalLink className="h-3 w-3" aria-hidden="true" />
            </span>
          </a>

          {/* Chocolate & gold details + direct Google Maps button */}
          <div className="text-canvas md:col-span-7">
            <p className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-gold-400">
              <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              Exact Parlor Location
            </p>
            <h3 className="mt-2 font-display text-2xl font-bold leading-tight text-canvas sm:text-3xl">
              {PARLOR_INFO.name}
            </h3>
            <p className="mt-1 text-base font-medium text-gold-400/95" dir="rtl">
              چاغی 25 آئس کریم اور جوس پارلر
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-canvas/85 sm:text-base">
              {PARLOR_INFO.address}
            </p>
            <p className="mt-1.5 text-xs text-canvas/70 sm:text-sm">
              Opposite GC University <span aria-hidden="true">·</span> Near Al-Noor Hospital
            </p>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={PARLOR_INFO.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-lg bg-gold-400 px-5 py-2.5 text-sm font-bold text-espresso-950 shadow-md transition-colors hover:bg-gold-500 whitespace-nowrap shrink-0"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Open in Google Maps
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <span className="text-xs text-canvas/70">
                Click the map or button to view directions
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
        {/* Left column: Phone & Seating Details */}
        <div className="lg:col-span-5">
          <div className="divide-y divide-hairline border-y border-hairline">
            {/* Phone */}
            <div className="py-5">
              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-700"
                  aria-hidden="true"
                />
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-medium text-ink-muted">Phone &amp; WhatsApp</p>
                  <a
                    href={`tel:${PARLOR_INFO.phoneRaw}`}
                    className="mt-1 inline-block text-lg font-bold text-espresso-900 tabular-nums hover:text-cobalt-700 transition-colors"
                  >
                    {PARLOR_INFO.phoneDisplay}
                  </a>
                  <p className="text-xs text-ink-muted tabular-nums">
                    Direct dial: {PARLOR_INFO.phoneRaw}
                  </p>
                  <div className="mt-3 flex flex-wrap items-center gap-2.5">
                    <a
                      href={PARLOR_INFO.whatsappUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg bg-[#25D366] px-3.5 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1EBE5D] whitespace-nowrap shrink-0"
                    >
                      <WhatsAppIcon className="h-3.5 w-3.5" />
                      WhatsApp
                    </a>
                    <a
                      href={`tel:${PARLOR_INFO.phoneRaw}`}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3.5 py-2 text-xs font-semibold text-espresso-900 transition-colors hover:border-espresso-900 whitespace-nowrap shrink-0"
                    >
                      Call Now
                    </a>
                    <button
                      type="button"
                      onClick={() => copyText(PARLOR_INFO.phoneRaw, 'phone')}
                      className="inline-flex min-h-[38px] items-center gap-1.5 rounded-lg border border-hairline bg-surface px-3.5 py-2 text-xs font-semibold text-espresso-900 transition-colors hover:bg-surface-muted whitespace-nowrap shrink-0"
                    >
                      {copiedField === 'phone' ? (
                        <>
                          <Check className="h-3.5 w-3.5 text-emerald-700" aria-hidden="true" />
                          Number Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                          Copy Number
                        </>
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* Family Hall note */}
            <div className="py-5">
              <div className="flex items-start gap-3">
                <Users
                  className="mt-0.5 h-5 w-5 shrink-0 text-cobalt-700"
                  aria-hidden="true"
                />
                <div>
                  <p className="text-xs font-medium text-ink-muted">Seating Arrangement</p>
                  <p className="mt-1 text-sm font-semibold text-espresso-900">
                    Separate Family Hall Available
                  </p>
                  <p className="mt-0.5 text-xs text-ink-muted">
                    Families are welcomed in a dedicated seating area separate from the
                    main counter.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right column: Contact Form */}
        <div id="contact" className="lg:col-span-7">
          <div className="rounded-2xl border border-hairline bg-surface p-6 sm:p-8">
            <h3 className="font-display text-2xl font-bold text-espresso-900">
              Send an Inquiry
            </h3>
            <p className="mt-2 text-sm text-ink-muted">
              Prepare your message for family seating or parlor inquiries, or call{' '}
              <a
                href={`tel:${PARLOR_INFO.phoneRaw}`}
                className="font-semibold text-espresso-900 tabular-nums underline decoration-cobalt-600/50 underline-offset-2 hover:text-cobalt-700"
              >
                {PARLOR_INFO.phoneDisplay}
              </a>{' '}
              /{' '}
              <a
                href={PARLOR_INFO.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#1A9E4B] underline decoration-[#25D366]/50 underline-offset-2 hover:text-[#147D3B]"
              >
                WhatsApp
              </a>{' '}
              for immediate help.
            </p>

            {submitted ? (
              <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50/70 p-6">
                <div className="flex items-start gap-3">
                  <CheckCircle2
                    className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700"
                    aria-hidden="true"
                  />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-display text-lg font-bold text-espresso-900">
                      Inquiry note ready
                    </h4>
                    <p className="mt-1 text-sm text-ink-muted">
                      Thank you, {submitted.name}. Your inquiry has been noted below. To
                      confirm directly with the parlor, please call{' '}
                      <span className="font-semibold text-espresso-900 tabular-nums">
                        {PARLOR_INFO.phoneDisplay}
                      </span>
                      .
                    </p>

                    <dl className="mt-4 space-y-2 border-t border-emerald-200/80 pt-4 text-sm">
                      <div className="flex gap-2">
                        <dt className="font-medium text-ink-muted">Topic:</dt>
                        <dd className="font-semibold text-espresso-900">
                          {submitted.topic}
                        </dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="font-medium text-ink-muted">Phone:</dt>
                        <dd className="font-semibold text-espresso-900 tabular-nums">
                          {submitted.phone}
                        </dd>
                      </div>
                      <div className="flex gap-2">
                        <dt className="font-medium text-ink-muted">Message:</dt>
                        <dd className="text-espresso-900">{submitted.message}</dd>
                      </div>
                    </dl>

                    <div className="mt-5 flex flex-wrap items-center gap-3">
                      <a
                        href={`https://wa.me/${PARLOR_INFO.whatsappNumber}?text=${encodeURIComponent(
                          `Assalam-o-Alaikum Chaghi 25!\nName: ${submitted.name}\nPhone: ${submitted.phone}\nTopic: ${submitted.topic}\nMessage: ${submitted.message}`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-[#25D366] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#1EBE5D]"
                      >
                        <WhatsAppIcon className="h-3.5 w-3.5" />
                        Send on WhatsApp
                      </a>
                      <a
                        href={`tel:${PARLOR_INFO.phoneRaw}`}
                        className="inline-flex min-h-[42px] items-center gap-2 rounded-lg bg-espresso-900 px-4 py-2 text-xs font-semibold text-canvas transition-colors hover:bg-espresso-700"
                      >
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        Call {PARLOR_INFO.phoneDisplay}
                      </a>
                      <button
                        type="button"
                        onClick={resetForm}
                        className="inline-flex min-h-[42px] items-center rounded-lg border border-hairline bg-surface px-4 py-2 text-xs font-semibold text-espresso-900 transition-colors hover:bg-surface-muted"
                      >
                        Write Another Inquiry
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-sm font-medium text-espresso-900"
                    >
                      Your Name
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-espresso-900 placeholder:text-ink-muted/65 focus:border-cobalt-600 focus:outline-none"
                    />
                    {errors.name && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.name}
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-sm font-medium text-espresso-900"
                    >
                      Phone Number
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="0300-0000000"
                      className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-espresso-900 tabular-nums placeholder:text-ink-muted/65 focus:border-cobalt-600 focus:outline-none"
                    />
                    {errors.phone && (
                      <p className="mt-1.5 text-xs font-medium text-red-700">
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-topic"
                    className="block text-sm font-medium text-espresso-900"
                  >
                    Inquiry Type
                  </label>
                  <select
                    id="contact-topic"
                    value={topic}
                    onChange={(e) => setTopic(e.target.value as InquiryTopic)}
                    className="mt-1.5 w-full rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-espresso-900 focus:border-cobalt-600 focus:outline-none"
                  >
                    <option value="Family Hall Seating">Family Hall Seating</option>
                    <option value="Menu & Order">Menu &amp; Order</option>
                    <option value="General Inquiry">General Inquiry</option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-sm font-medium text-espresso-900"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    rows={4}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Ask about menu items, prices, or separate Family Hall seating..."
                    className="mt-1.5 w-full resize-y rounded-lg border border-hairline bg-canvas px-3.5 py-2.5 text-sm text-espresso-900 placeholder:text-ink-muted/65 focus:border-cobalt-600 focus:outline-none"
                  />
                  {errors.message && (
                    <p className="mt-1.5 text-xs font-medium text-red-700">
                      {errors.message}
                    </p>
                  )}
                </div>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="submit"
                    className="inline-flex min-h-[44px] items-center justify-center rounded-lg bg-espresso-900 px-6 py-2.5 text-sm font-semibold text-canvas transition-colors hover:bg-espresso-700 whitespace-nowrap shrink-0"
                  >
                    Submit Inquiry
                  </button>
                  <p className="text-xs text-ink-muted">
                    Direct phone line:{' '}
                    <span className="font-semibold text-espresso-900 tabular-nums">
                      {PARLOR_INFO.phoneRaw}
                    </span>
                  </p>
                </div>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
