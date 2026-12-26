import React, { useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  Sun,
  Moon,
  Check,
  Instagram,
  MessageCircle,
  Sparkles,
  Users,
} from 'lucide-react';
import { CAFE_INFO, INSTAGRAM_MOMENTS, VIBE_ZONES, VibeZone } from '../data/cafeData';

export const VibePage: React.FC = () => {
  const [activeZoneId, setActiveZoneId] = useState<VibeZone['id']>('anime');
  const [lightingMode, setLightingMode] = useState<'night' | 'day'>('night');
  const [guestName, setGuestName] = useState('');
  const [groupSize, setGroupSize] = useState('4–6 friends');
  const [preferredTime, setPreferredTime] = useState('Evening (6 PM – 8 PM)');
  const [occasionNote, setOccasionNote] = useState('');
  const reduceMotion = useReducedMotion();

  const activeZone =
    VIBE_ZONES.find((z) => z.id === activeZoneId) ?? VIBE_ZONES[0];

  const isNight = lightingMode === 'night';

  const handleGroupInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      `Hi Noob Cafe! We want to book a hangout table:`,
      `Name: ${guestName.trim() || 'Guest'}`,
      `Group Size: ${groupSize}`,
      `Preferred Time: ${preferredTime}`,
      `Favorite Corner: ${activeZone.name}`,
      ...(occasionNote.trim() ? [`Occasion / Note: ${occasionNote.trim()}`] : []),
    ];
    const url = `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
      lines.join('\n')
    )}`;
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  return (
    <div
      className={`transition-colors duration-300 ${
        isNight
          ? 'dark-surface bg-[var(--bg-espresso)] text-[var(--ink-on-dark)]'
          : 'bg-[var(--bg-paper)] text-[var(--ink-primary)]'
      }`}
    >
      {/* 1. HEADER WITH DAY CHILL VS NIGHT LED GLOW TOGGLE */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-10 sm:px-6 sm:pt-14 lg:px-8">
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-2xl">
            <h1 className="font-display text-4xl leading-tight font-extrabold sm:text-6xl">
              Built for hanging out, not hurrying out.
            </h1>
            <p
              className={`mt-4 text-sm leading-relaxed sm:text-base ${
                isNight
                  ? 'text-[var(--ink-on-dark-muted)]'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              From black-and-white manga panels and supercar posters to warm
              evening fairy lights and our pearl heart selfie mirror — explore
              every corner of Noob Cafe Dongargaon.
            </p>
          </div>

          {/* Interactive Ambience Lighting Toggle */}
          <div
            className={`inline-flex self-start rounded-full border p-1 ${
              isNight
                ? 'border-[var(--border-dark-strong)] bg-[var(--bg-espresso-elevated)]'
                : 'border-[var(--border-warm-strong)] bg-[var(--bg-paper-card)]'
            }`}
            role="group"
            aria-label="Preview cafe lighting"
          >
            <button
              type="button"
              onClick={() => setLightingMode('night')}
              className={`pressable inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-xs font-bold ${
                isNight
                  ? 'bg-[var(--brand-gold)] text-[var(--ink-primary)]'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              <Moon className="h-3.5 w-3.5" aria-hidden="true" />
              Evening LED Glow
            </button>
            <button
              type="button"
              onClick={() => setLightingMode('day')}
              className={`pressable inline-flex min-h-[40px] items-center gap-2 rounded-full px-4 text-xs font-bold ${
                !isNight
                  ? 'bg-[var(--brand-crimson)] text-[var(--ink-on-crimson)]'
                  : 'text-[var(--ink-on-dark-muted)]'
              }`}
            >
              <Sun className="h-3.5 w-3.5" aria-hidden="true" />
              Daytime Chai Vibe
            </button>
          </div>
        </div>
      </section>

      {/* 2. INTERACTIVE 4-ZONE POSTER WALL EXPLORER */}
      <section className="mx-auto max-w-7xl px-4 pb-16 sm:px-6 sm:pb-24 lg:px-8">
        {/* Zone Selector Tabs */}
        <div
          className="no-scrollbar mb-6 flex gap-2 overflow-x-auto pb-1"
          role="tablist"
          aria-label="Cafe interior zones"
        >
          {VIBE_ZONES.map((zone) => {
            const active = zone.id === activeZoneId;
            return (
              <button
                key={zone.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveZoneId(zone.id)}
                className={`pressable min-h-[44px] shrink-0 rounded-full border px-5 text-sm font-bold ${
                  active
                    ? 'border-[var(--brand-crimson)] bg-[var(--brand-crimson)] text-[var(--ink-on-crimson)]'
                    : isNight
                      ? 'border-[var(--border-dark)] bg-[var(--bg-espresso-elevated)] text-[var(--ink-on-dark)] hover:border-[var(--brand-gold)]'
                      : 'border-[var(--border-warm)] bg-[var(--bg-paper-card)] text-[var(--ink-primary)] hover:border-[var(--ink-primary)]'
                }`}
              >
                {zone.shortTitle}
              </button>
            );
          })}
        </div>

        {/* Active Zone Showcase */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeZone.id}
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: 10 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            className={`grid overflow-hidden rounded-2xl border lg:grid-cols-12 ${
              isNight
                ? 'border-[var(--border-dark)] bg-[var(--bg-espresso-elevated)]'
                : 'border-[var(--border-warm)] bg-[var(--bg-paper-card)]'
            }`}
          >
            <div className="relative overflow-hidden lg:col-span-7">
              <img
                src={activeZone.image}
                alt={activeZone.imageAlt}
                width={1200}
                height={900}
                className={`h-full max-h-[520px] w-full object-cover transition-[filter] duration-300 ${
                  isNight ? 'brightness-95 contrast-105' : 'brightness-105 saturate-105'
                }`}
              />
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5">
              <div>
                <h2 className="font-display text-2xl leading-tight font-extrabold sm:text-3xl">
                  {activeZone.name}
                </h2>
                <p
                  className={`font-script mt-1 text-2xl ${
                    isNight
                      ? 'text-[var(--brand-gold)]'
                      : 'text-[var(--brand-crimson)]'
                  }`}
                >
                  {activeZone.headline}
                </p>
                <p
                  className={`mt-4 text-sm leading-relaxed ${
                    isNight
                      ? 'text-[var(--ink-on-dark-muted)]'
                      : 'text-[var(--ink-muted)]'
                  }`}
                >
                  {activeZone.description}
                </p>

                <ul className="mt-6 space-y-2.5">
                  {activeZone.highlights.map((bullet) => (
                    <li key={bullet} className="flex items-start gap-2.5 text-sm">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-gold)]"
                        aria-hidden="true"
                      />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div
                className={`mt-7 rounded-xl border p-4 text-xs ${
                  isNight
                    ? 'border-[var(--border-dark)] bg-[var(--bg-espresso)] text-[var(--ink-on-dark-muted)]'
                    : 'border-[var(--border-warm)] bg-[var(--bg-paper)] text-[var(--ink-muted)]'
                }`}
              >
                <span className="inline-flex items-center gap-1.5 font-bold text-[var(--brand-gold)]">
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Best for:
                </span>{' '}
                {activeZone.bestFor}
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </section>

      {/* 3. COMMUNITY REELS & @NOOB.CAFE FEED */}
      <section
        className={`border-y py-16 sm:py-20 ${
          isNight
            ? 'border-[var(--border-dark)] bg-[var(--bg-espresso-elevated)]'
            : 'border-[var(--border-warm)] bg-[var(--bg-paper-elevated)]'
        }`}
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div>
              <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
                Straight from {CAFE_INFO.handle}
              </h2>
              <p
                className={`mt-2 text-sm ${
                  isNight
                    ? 'text-[var(--ink-on-dark-muted)]'
                    : 'text-[var(--ink-muted)]'
                }`}
              >
                Tag us in your mirror selfies, Maggi pulls, and anime wall shots.
              </p>
            </div>
            <a
              href={CAFE_INFO.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-crimson)] px-5 text-sm font-bold text-[var(--ink-on-crimson)] hover:bg-[var(--brand-crimson-deep)]"
            >
              <Instagram className="h-4 w-4" aria-hidden="true" />
              Follow {CAFE_INFO.handle}
            </a>
          </div>

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {INSTAGRAM_MOMENTS.map((post) => (
              <a
                key={post.id}
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className={`hover-photo-zoom group flex flex-col overflow-hidden rounded-2xl border ${
                  isNight
                    ? 'border-[var(--border-dark)] bg-[var(--bg-espresso)]'
                    : 'border-[var(--border-warm)] bg-[var(--bg-paper-card)]'
                }`}
              >
                <div className="overflow-hidden">
                  <img
                    src={post.image}
                    alt={post.tag}
                    width={800}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[4/3] w-full object-cover"
                  />
                </div>
                <div className="flex flex-1 flex-col justify-between p-5">
                  <p className="text-sm leading-relaxed">{post.caption}</p>
                  <p
                    className={`mt-3 text-xs font-bold ${
                      isNight
                        ? 'text-[var(--brand-gold)]'
                        : 'text-[var(--brand-crimson)]'
                    }`}
                  >
                    {post.tag}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </div>
      </section>

      {/* 4. SQUAD HANGOUT / MINI-BIRTHDAY TABLE INQUIRY */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div
          className={`grid gap-8 rounded-2xl border p-6 sm:p-10 lg:grid-cols-12 ${
            isNight
              ? 'border-[var(--border-dark)] bg-[var(--bg-espresso-elevated)]'
              : 'border-[var(--border-warm)] bg-[var(--bg-paper-card)]'
          }`}
        >
          <div className="lg:col-span-5">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-gold)] px-3 py-1 text-xs font-extrabold text-[var(--ink-primary)]">
              <Users className="h-3.5 w-3.5" aria-hidden="true" />
              College Groups &amp; Birthdays
            </span>
            <h2 className="font-display mt-4 text-3xl font-extrabold">
              Coming with your whole squad?
            </h2>
            <p
              className={`mt-3 text-sm leading-relaxed ${
                isNight
                  ? 'text-[var(--ink-on-dark-muted)]'
                  : 'text-[var(--ink-muted)]'
              }`}
            >
              Planning a friend&apos;s birthday treat, after-exam party, or
              evening anime catch-up? Ping us on WhatsApp ahead of time so we
              keep tables ready and start prepping your snacks fresh.
            </p>
          </div>

          <form
            onSubmit={handleGroupInquirySubmit}
            className="grid gap-4 sm:grid-cols-2 lg:col-span-7"
          >
            <div>
              <label
                htmlFor="vibe-guest-name"
                className="mb-1.5 block text-xs font-bold"
              >
                Your Name
              </label>
              <input
                id="vibe-guest-name"
                name="guestName"
                type="text"
                autoComplete="name"
                required
                value={guestName}
                onChange={(e) => setGuestName(e.target.value)}
                placeholder="e.g., Ananya Sahu…"
                className={`min-h-[44px] w-full rounded-xl border px-3.5 text-sm ${
                  isNight
                    ? 'border-[var(--border-dark-strong)] bg-[var(--bg-espresso)] text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-muted)]/60'
                    : 'border-[var(--border-warm-strong)] bg-[var(--bg-paper)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70'
                }`}
              />
            </div>

            <div>
              <label
                htmlFor="vibe-group-size"
                className="mb-1.5 block text-xs font-bold"
              >
                Group Size
              </label>
              <select
                id="vibe-group-size"
                value={groupSize}
                onChange={(e) => setGroupSize(e.target.value)}
                className={`min-h-[44px] w-full rounded-xl border px-3.5 text-sm ${
                  isNight
                    ? 'border-[var(--border-dark-strong)] bg-[var(--bg-espresso)] text-[var(--ink-on-dark)]'
                    : 'border-[var(--border-warm-strong)] bg-[var(--bg-paper)] text-[var(--ink-primary)]'
                }`}
              >
                <option value="2–3 friends">2–3 friends</option>
                <option value="4–6 friends">4–6 friends</option>
                <option value="7–10 friends (Squad / Birthday)">
                  7–10 friends (Squad / Birthday)
                </option>
                <option value="10+ group celebration">
                  10+ group celebration
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="vibe-time"
                className="mb-1.5 block text-xs font-bold"
              >
                Preferred Slot
              </label>
              <select
                id="vibe-time"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className={`min-h-[44px] w-full rounded-xl border px-3.5 text-sm ${
                  isNight
                    ? 'border-[var(--border-dark-strong)] bg-[var(--bg-espresso)] text-[var(--ink-on-dark)]'
                    : 'border-[var(--border-warm-strong)] bg-[var(--bg-paper)] text-[var(--ink-primary)]'
                }`}
              >
                <option value="Afternoon (12 PM – 3 PM)">
                  Afternoon (12 PM – 3 PM)
                </option>
                <option value="Chai Break (4 PM – 6 PM)">
                  Chai Break (4 PM – 6 PM)
                </option>
                <option value="Evening (6 PM – 8 PM)">
                  Evening (6 PM – 8 PM)
                </option>
                <option value="Night Chill (8 PM – 10 PM)">
                  Night Chill (8 PM – 10 PM)
                </option>
              </select>
            </div>

            <div>
              <label
                htmlFor="vibe-note"
                className="mb-1.5 block text-xs font-bold"
              >
                Occasion or Pre-Order Note
              </label>
              <input
                id="vibe-note"
                name="occasionNote"
                type="text"
                autoComplete="off"
                value={occasionNote}
                onChange={(e) => setOccasionNote(e.target.value)}
                placeholder="e.g., Friend's birthday, anime wall table…"
                className={`min-h-[44px] w-full rounded-xl border px-3.5 text-sm ${
                  isNight
                    ? 'border-[var(--border-dark-strong)] bg-[var(--bg-espresso)] text-[var(--ink-on-dark)] placeholder:text-[var(--ink-on-dark-muted)]/60'
                    : 'border-[var(--border-warm-strong)] bg-[var(--bg-paper)] text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/70'
                }`}
              />
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                className="pressable inline-flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-crimson)] px-6 text-sm font-bold text-[var(--ink-on-crimson)] hover:bg-[var(--brand-crimson-deep)] sm:w-auto"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                Send Table Request on WhatsApp
              </button>
            </div>
          </form>
        </div>
      </section>
    </div>
  );
};
