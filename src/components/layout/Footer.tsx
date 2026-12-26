import React from 'react';
import { Link } from 'react-router-dom';
import { Instagram, MapPin, Phone, Clock, MessageCircle } from 'lucide-react';
import { NoobLogo } from '../brand/NoobLogo';
import { CAFE_INFO } from '../../data/cafeData';

export const Footer: React.FC = () => {
  return (
    <footer className="dark-surface border-t border-[var(--border-dark)] bg-[var(--bg-espresso)] text-[var(--ink-on-dark)]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand Column */}
          <div className="md:col-span-5">
            <Link to="/" aria-label="Noob Cafe Home" className="inline-block">
              <NoobLogo variant="light" size="md" />
            </Link>
            <p className="font-display mt-4 text-xl font-bold text-[var(--ink-on-dark)]">
              {CAFE_INFO.taglines.banner}
            </p>
            <p className="mt-2 max-w-sm text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
              {CAFE_INFO.taglines.bio}. Come for pocket-friendly chai, Maggi,
              pizzas & mocktails — stay for the anime, supercar & fairy-light
              vibes.
            </p>
            <div className="mt-5 flex flex-wrap gap-2.5">
              <a
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-full border border-[var(--border-dark-strong)] bg-[var(--bg-espresso-elevated)] px-4 text-sm font-semibold text-[var(--ink-on-dark)] hover:border-[var(--brand-gold)]"
              >
                <Instagram className="h-4 w-4 text-[var(--brand-gold)]" aria-hidden="true" />
                {CAFE_INFO.handle}
              </a>
              <a
                href={`https://wa.me/${CAFE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-crimson)] px-4 text-sm font-semibold text-[var(--ink-on-crimson)] hover:bg-[var(--brand-crimson-deep)]"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                WhatsApp Order
              </a>
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3">
            <h2 className="font-display text-base font-bold text-[var(--brand-gold)]">
              Explore Noob Cafe
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm text-[var(--ink-on-dark-muted)]">
              <li>
                <Link to="/" className="hover:text-[var(--ink-on-dark)]">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/menu" className="hover:text-[var(--ink-on-dark)]">
                  Full Menu (32 Items)
                </Link>
              </li>
              <li>
                <Link to="/vibe" className="hover:text-[var(--ink-on-dark)]">
                  Anime & Supercar Vibe
                </Link>
              </li>
              <li>
                <Link to="/story" className="hover:text-[var(--ink-on-dark)]">
                  Founder Story & Student Pass
                </Link>
              </li>
              <li>
                <Link to="/visit" className="hover:text-[var(--ink-on-dark)]">
                  Location, Delivery & Table QR
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact & Hours */}
          <div className="md:col-span-4">
            <h2 className="font-display text-base font-bold text-[var(--brand-gold)]">
              Drop By or Order Home
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--ink-on-dark-muted)]">
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--glow-amber)]"
                  aria-hidden="true"
                />
                <span>{CAFE_INFO.addressFull}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Clock
                  className="h-4 w-4 shrink-0 text-[var(--glow-amber)]"
                  aria-hidden="true"
                />
                <span>Daily · {CAFE_INFO.hoursDisplay}</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone
                  className="h-4 w-4 shrink-0 text-[var(--glow-amber)]"
                  aria-hidden="true"
                />
                <a
                  href={`tel:${CAFE_INFO.phoneRaw}`}
                  className="tabular-nums font-semibold text-[var(--ink-on-dark)] hover:text-[var(--brand-gold)]"
                >
                  {CAFE_INFO.phoneDisplay}
                </a>
              </li>
            </ul>
            <p className="font-script mt-4 text-xl text-[var(--brand-gold)]">
              "{CAFE_INFO.taglines.menuFooter}"
            </p>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-3 border-t border-[var(--border-dark)] pt-6 text-xs text-[var(--ink-on-dark-muted)] sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {CAFE_INFO.cityTitle} ({CAFE_INFO.hindiName}). Founded by{' '}
            {CAFE_INFO.founderHandle}.
          </p>
          <p>
            Home delivery across Dongargaon · 10–15% Student Discount with ID
          </p>
        </div>
      </div>
    </footer>
  );
};
