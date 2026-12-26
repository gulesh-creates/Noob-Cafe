import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import {
  MapPin,
  Clock,
  Phone,
  MessageCircle,
  Copy,
  Check,
  Printer,
  Star,
  QrCode,
  ExternalLink,
  Instagram,
} from 'lucide-react';
import { CAFE_INFO, getCafeOpenStatus } from '../data/cafeData';
import { NoobLogo } from '../components/brand/NoobLogo';
import { useOrder } from '../context/OrderContext';

const DELIVERY_STEPS = [
  {
    step: '1',
    title: 'Build your bag online',
    detail:
      'Pick from all 32 dishes, add Extra Cheese (+₹20) where you like, and toggle Student Discount if applicable.',
  },
  {
    step: '2',
    title: 'Send on WhatsApp in 1 tap',
    detail:
      'Your itemized order with Dongargaon landmark opens ready-to-send on WhatsApp (8085226486).',
  },
  {
    step: '3',
    title: 'Cooked fresh & delivered',
    detail:
      'Prepared hot in 15–20 minutes (₹10 parcel charge) and sent straight to your location in Dongargaon.',
  },
];

export const VisitPage: React.FC = () => {
  const { showToast } = useOrder();
  const [copiedKey, setCopiedKey] = useState<'address' | 'plus' | null>(null);
  const [qrMode, setQrMode] = useState<'menu' | 'review'>('menu');
  const status = getCafeOpenStatus();

  const qrTargetUrl =
    qrMode === 'menu' ? CAFE_INFO.productionMenuUrl : CAFE_INFO.googleReviewUrl;

  const copyText = async (text: string, key: 'address' | 'plus', label: string) => {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedKey(key);
      showToast(`Copied ${label}`, false);
      window.setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      showToast(`Could not copy automatically — select text manually`, false);
    }
  };

  return (
    <div>
      {/* 1. LOCATION, MAP & CONTACT HEADER */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-14 sm:pb-24 lg:px-8">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-extrabold text-[var(--ink-primary)] sm:text-5xl">
            Visit Noob Cafe or order home in Dongargaon.
          </h1>
          <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
            Right on Shani Mandir Road, beside Lalli Traders — easy to spot by
            our red Noob Cafe signboard and glowing evening fairy lights.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Embedded Live Google Map */}
          <div className="overflow-hidden rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-paper-card)] lg:col-span-7">
            <iframe
              title="Noob Cafe Dongargaon on Google Maps"
              src={CAFE_INFO.googleMapsEmbedUrl}
              loading="lazy"
              allowFullScreen
              referrerPolicy="strict-origin-when-cross-origin"
              className="h-[360px] w-full border-0 sm:h-[440px]"
            />
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-warm)] px-5 py-3.5 text-xs">
              <span className="font-semibold text-[var(--ink-primary)]">
                Exact Cafe Pin: <span className="font-bold">Shani Mandir Rd, Dongargaon</span>
              </span>
              <a
                href={CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-crimson)] px-3.5 py-1.5 font-bold text-[var(--ink-on-crimson)] hover:bg-[var(--brand-crimson-deep)]"
              >
                Open Exact Pin in Google Maps
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>
          </div>

          {/* Practical Contact Details */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-paper-card)] p-6 sm:p-8 lg:col-span-5">
            <div className="space-y-6">
              <div>
                <div className="inline-flex items-center gap-2 rounded-full border border-[var(--border-warm)] bg-[var(--bg-paper)] px-3.5 py-1.5 text-xs font-bold text-[var(--ink-primary)]">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      status.isOpen
                        ? 'bg-[var(--status-open)]'
                        : 'bg-[var(--glow-amber)]'
                    }`}
                  />
                  {status.label} · {CAFE_INFO.hoursDisplay}
                </div>
                <h2 className="font-display mt-4 text-2xl font-extrabold text-[var(--ink-primary)]">
                  {CAFE_INFO.cityTitle}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {CAFE_INFO.addressFull}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      copyText(CAFE_INFO.addressFull, 'address', 'cafe address')
                    }
                    className="pressable inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-warm-strong)] bg-[var(--bg-paper)] px-3.5 text-xs font-bold text-[var(--ink-primary)]"
                  >
                    {copiedKey === 'address' ? (
                      <Check className="h-3.5 w-3.5 text-[var(--status-open)]" aria-hidden="true" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    Copy Address
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      copyText(CAFE_INFO.plusCode, 'plus', 'Google Plus Code')
                    }
                    className="pressable inline-flex min-h-[38px] items-center gap-1.5 rounded-full border border-[var(--border-warm-strong)] bg-[var(--bg-paper)] px-3.5 text-xs font-bold text-[var(--ink-primary)]"
                  >
                    {copiedKey === 'plus' ? (
                      <Check className="h-3.5 w-3.5 text-[var(--status-open)]" aria-hidden="true" />
                    ) : (
                      <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    )}
                    Copy Plus Code
                  </button>
                </div>
              </div>

              <div className="space-y-3 border-t border-[var(--border-warm)] pt-5 text-sm">
                <div className="flex items-center gap-3">
                  <Phone className="h-4 w-4 text-[var(--brand-crimson)]" aria-hidden="true" />
                  <a
                    href={`tel:${CAFE_INFO.phoneRaw}`}
                    className="tabular-nums font-bold text-[var(--ink-primary)] hover:text-[var(--brand-crimson)]"
                  >
                    {CAFE_INFO.phoneDisplay}
                  </a>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-[var(--brand-crimson)]" aria-hidden="true" />
                  <span className="text-[var(--ink-muted)]">
                    Open all days · {CAFE_INFO.hoursDisplay}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Instagram className="h-4 w-4 text-[var(--brand-crimson)]" aria-hidden="true" />
                  <a
                    href={CAFE_INFO.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-[var(--ink-primary)] hover:text-[var(--brand-crimson)]"
                  >
                    {CAFE_INFO.handle}
                  </a>
                </div>
              </div>
            </div>

            <div className="mt-7 grid gap-2.5 sm:grid-cols-2">
              <a
                href={`https://wa.me/${CAFE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--brand-crimson)] px-4 text-sm font-bold text-[var(--ink-on-crimson)] hover:bg-[var(--brand-crimson-deep)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Us
              </a>
              <a
                href={`tel:${CAFE_INFO.phoneRaw}`}
                className="pressable inline-flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[var(--ink-primary)] px-4 text-sm font-bold text-[var(--ink-on-dark)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                Call Cafe
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 2. DONGARGAON HOME DELIVERY 3-STEP FLOW (Genuine sequential steps) */}
      <section className="border-y border-[var(--border-warm)] bg-[var(--bg-paper-elevated)] py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-extrabold text-[var(--ink-primary)]">
                How Dongargaon Home Delivery works
              </h2>
              <p className="mt-1.5 text-sm text-[var(--ink-muted)]">
                Zero app commissions. Order straight from Noob Cafe&apos;s
                kitchen via WhatsApp.
              </p>
            </div>
            <Link
              to="/menu"
              className="pressable inline-flex min-h-[44px] items-center rounded-full bg-[var(--brand-crimson)] px-6 text-sm font-bold text-[var(--ink-on-crimson)]"
            >
              Start an Order
            </Link>
          </div>

          <ol className="mt-8 grid gap-5 md:grid-cols-3">
            {DELIVERY_STEPS.map((item) => (
              <li
                key={item.step}
                className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-paper-card)] p-6"
              >
                <span className="tabular-nums inline-flex h-9 w-9 items-center justify-center rounded-full bg-[var(--brand-crimson)] font-display text-sm font-extrabold text-[var(--ink-on-crimson)]">
                  {item.step}
                </span>
                <h3 className="font-display mt-4 text-xl font-bold text-[var(--ink-primary)]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {item.detail}
                </p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* 3. PRINTABLE TABLE QR STANDEE & GOOGLE REVIEW BOOSTER */}
      <section className="dark-surface bg-[var(--bg-espresso)] py-16 text-[var(--ink-on-dark)] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Explanation & Mode Switch */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-gold)] px-3.5 py-1.5 text-xs font-extrabold text-[var(--ink-primary)]">
                <QrCode className="h-3.5 w-3.5" aria-hidden="true" />
                Live In-Cafe Table QR Standee
              </span>
              <h2 className="font-display mt-4 text-3xl leading-tight font-extrabold sm:text-4xl">
                Scan right from any table for menu, WhatsApp order, or 5-star
                Google reviews.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--ink-on-dark-muted)] sm:text-base">
                Place this branded QR tent card on every wooden table at Noob
                Cafe. Guests scan once to browse all 32 items, order takeaway or
                delivery later from home, or leave a quick Google review that
                helps Noob Cafe rank #1 in Dongargaon.
              </p>

              {/* Toggle QR Mode */}
              <div
                className="mt-6 inline-flex rounded-full border border-[var(--border-dark-strong)] bg-[var(--bg-espresso-elevated)] p-1"
                role="group"
                aria-label="Choose QR code destination"
              >
                <button
                  type="button"
                  onClick={() => setQrMode('menu')}
                  className={`pressable min-h-[40px] rounded-full px-4 text-xs font-bold ${
                    qrMode === 'menu'
                      ? 'bg-[var(--brand-crimson)] text-[var(--ink-on-crimson)]'
                      : 'text-[var(--ink-on-dark-muted)]'
                  }`}
                >
                  Digital Menu QR
                </button>
                <button
                  type="button"
                  onClick={() => setQrMode('review')}
                  className={`pressable min-h-[40px] rounded-full px-4 text-xs font-bold ${
                    qrMode === 'review'
                      ? 'bg-[var(--brand-gold)] text-[var(--ink-primary)]'
                      : 'text-[var(--ink-on-dark-muted)]'
                  }`}
                >
                  5★ Google Review QR
                </button>
              </div>

              <div className="mt-7 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="pressable inline-flex min-h-[46px] items-center gap-2 rounded-full bg-[var(--ink-on-dark)] px-6 text-sm font-extrabold text-[var(--ink-primary)] hover:bg-[var(--brand-gold)]"
                >
                  <Printer className="h-4 w-4" aria-hidden="true" />
                  Print Standee Preview
                </button>
                <a
                  href={CAFE_INFO.googleReviewUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pressable inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-dark-strong)] px-5 text-sm font-bold text-[var(--ink-on-dark)] hover:border-[var(--brand-gold)]"
                >
                  <Star className="h-4 w-4 text-[var(--brand-gold)]" aria-hidden="true" />
                  Open Google Reviews
                </a>
              </div>
            </div>

            {/* Physical Table Standee Card Preview */}
            <div className="flex justify-center lg:col-span-6">
              <div
                style={{ boxShadow: 'var(--shadow-photo)' }}
                className="w-full max-w-sm overflow-hidden rounded-2xl bg-[var(--bg-paper)] text-center text-[var(--ink-primary)]"
              >
                {/* Crimson Top Header matching signboard */}
                <div className="bg-[var(--brand-crimson)] px-6 py-5 text-[var(--ink-on-crimson)]">
                  <NoobLogo variant="crimson" size="sm" />
                  <p className="mt-1.5 text-xs font-bold tracking-wider text-[var(--brand-gold)]">
                    Chay. Chat. Chill.
                  </p>
                </div>

                {/* Scannable QR Center */}
                <div className="px-6 py-6">
                  <p className="font-display text-lg font-extrabold text-[var(--ink-primary)]">
                    {qrMode === 'menu'
                      ? 'Scan for Digital Menu & WhatsApp Order'
                      : 'Loved the Vibes? Rate Us 5★ on Google'}
                  </p>

                  <div className="mx-auto mt-4 inline-flex rounded-2xl border-2 border-[var(--ink-primary)] bg-white p-4">
                    <QRCodeSVG
                      value={qrTargetUrl}
                      size={188}
                      level="M"
                      fgColor="#1B1210"
                      bgColor="#FFFFFF"
                    />
                  </div>

                  <p className="mt-3 text-xs font-semibold text-[var(--ink-muted)]">
                    {qrMode === 'menu'
                      ? '32 items from ₹15 · 10–15% Student Discount · Home Delivery'
                      : 'Takes 10 seconds · Helps Dongargaon find Noob Cafe'}
                  </p>

                  <a
                    href={qrTargetUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="mt-2 inline-flex max-w-full items-center gap-1 truncate rounded-full bg-[var(--bg-paper-elevated)] px-3 py-1 text-xs font-bold text-[var(--ink-primary)] hover:text-[var(--brand-crimson)]"
                  >
                    <span className="truncate">
                      {qrTargetUrl.replace(/^https:\/\//, '')}
                    </span>
                    <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                  </a>

                  <div className="mt-4 flex items-center justify-center gap-2 border-t border-[var(--border-warm)] pt-3 text-xs font-bold text-[var(--brand-crimson)]">
                    <span>{CAFE_INFO.handle}</span>
                    <span>·</span>
                    <span className="tabular-nums">{CAFE_INFO.phoneRaw}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
