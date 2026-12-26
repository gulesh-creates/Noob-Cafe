import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  Plus,
  Minus,
  MapPin,
  Clock,
  Star,
  GraduationCap,
  MessageCircle,
  Truck,
  ExternalLink,
  Instagram,
} from 'lucide-react';
import { CAFE_INFO, VERIFIED_REVIEWS, getCafeOpenStatus } from '../data/cafeData';
import { MENU_ITEMS } from '../data/menuData';
import { useOrder } from '../context/OrderContext';
import { EkCupKhushiSeal } from '../components/brand/EkCupKhushiSeal';

const HERO_BESTSELLER_IDS = [
  'dudh-wali-chai',
  'paneer-cheese-maggie',
  'twisty-noob',
  'cold-coffee',
  'blue-madness',
  'paneer-overload',
];

const MARQUEE_ITEMS = [
  'Dudh Wali Chai ₹15',
  'Twisty Noob Spiral Potato ₹70',
  'Paneer Cheese Maggie ₹90',
  'Blue Madness Mocktail ₹70',
  'Paneer Overload Pizza ₹150',
  '10–15% Student Discount',
  'Home Delivery in Dongargaon',
  'Open Daily 11 AM – 10 PM',
];

export const HomePage: React.FC = () => {
  const { addItem, updateQuantity, getItemQuantity, openBag, setStudentDiscount } =
    useOrder();
  const reduceMotion = useReducedMotion();
  const [sampleBill, setSampleBill] = useState<number>(300);
  const status = getCafeOpenStatus();

  const bestsellers = HERO_BESTSELLER_IDS.map((id) =>
    MENU_ITEMS.find((m) => m.id === id)
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  const savings10 = Math.round(sampleBill * 0.1);
  const savings15 = Math.round(sampleBill * 0.15);

  return (
    <div>
      {/* 1. EDITORIAL POSTER HERO */}
      <section className="mx-auto max-w-7xl px-4 pt-8 pb-14 sm:px-6 sm:pt-12 sm:pb-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Lead Column */}
          <div className="lg:col-span-6">
            <motion.h1
              initial={reduceMotion ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.52, ease: [0.23, 1, 0.32, 1] }}
              className="font-display text-5xl leading-[0.98] font-extrabold text-[var(--ink-primary)] sm:text-6xl lg:text-7xl"
            >
              Chay. Chat. Chill.
            </motion.h1>

            <motion.p
              initial={reduceMotion ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.48,
                delay: reduceMotion ? 0 : 0.08,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="mt-5 max-w-xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg"
            >
              Dongargaon&apos;s hangout cafe on Shani Mandir Road — kadak chai
              from <span className="tabular-nums font-bold text-[var(--ink-primary)]">₹15</span>,
              loaded Maggi, pizzas, chilled mocktails, anime &amp; supercar
              walls, and <span className="font-bold text-[var(--brand-crimson)]">10–15% off for students</span>.
            </motion.p>

            {/* Primary Actions */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.44,
                delay: reduceMotion ? 0 : 0.14,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="mt-7 flex flex-wrap items-center gap-3"
            >
              <Link
                to="/menu"
                className="pressable inline-flex min-h-[48px] items-center justify-center rounded-full bg-[var(--brand-crimson)] px-7 text-sm font-bold text-[var(--ink-on-crimson)] hover:bg-[var(--brand-crimson-deep)] sm:text-base"
              >
                Explore 32-Item Menu
              </Link>
              <button
                type="button"
                onClick={openBag}
                className="pressable inline-flex min-h-[48px] items-center justify-center gap-2 rounded-full border border-[var(--border-warm-strong)] bg-[var(--bg-paper-card)] px-6 text-sm font-bold text-[var(--ink-primary)] hover:border-[var(--ink-primary)] sm:text-base"
              >
                <MessageCircle className="h-4 w-4 text-[var(--brand-crimson)]" aria-hidden="true" />
                Order on WhatsApp
              </button>
            </motion.div>

            {/* Grounded Fact Strip */}
            <motion.div
              initial={reduceMotion ? false : { opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{
                duration: 0.4,
                delay: reduceMotion ? 0 : 0.2,
                ease: [0.23, 1, 0.32, 1],
              }}
              className="mt-8 grid grid-cols-1 gap-3 border-t border-[var(--border-warm)] pt-5 text-sm sm:grid-cols-3"
            >
              <div className="flex items-start gap-2">
                <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-crimson)]" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[var(--ink-primary)]">{status.label}</p>
                  <p className="text-xs text-[var(--ink-muted)]">{CAFE_INFO.hoursDisplay}</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-crimson)]" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[var(--ink-primary)]">Home Delivery</p>
                  <p className="text-xs text-[var(--ink-muted)]">Across Dongargaon</p>
                </div>
              </div>
              <div className="flex items-start gap-2">
                <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-crimson)]" aria-hidden="true" />
                <div>
                  <p className="font-bold text-[var(--ink-primary)]">Shani Mandir Rd</p>
                  <p className="text-xs text-[var(--ink-muted)]">Near Lalli Traders</p>
                </div>
              </div>
            </motion.div>
          </div>

          {/* Framed Cafe Photograph */}
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.56, ease: [0.23, 1, 0.32, 1] }}
            className="relative lg:col-span-6"
          >
            <div
              style={{ boxShadow: 'var(--shadow-photo)' }}
              className="hover-photo-zoom relative overflow-hidden rounded-2xl bg-[var(--bg-espresso)]"
            >
              <img
                src="/images/hero-table-spread.jpg"
                alt="Evening table at Noob Cafe Dongargaon with masala chai, grilled veggie cheese sandwich, and hot Maggi under warm fairy lights"
                width={1280}
                height={720}
                fetchPriority="high"
                className="aspect-[16/11] w-full object-cover"
              />
              <div className="flex flex-wrap items-center justify-between gap-2 bg-[var(--bg-espresso)] px-4 py-3 text-xs text-[var(--ink-on-dark-muted)]">
                <span className="font-semibold text-[var(--ink-on-dark)]">
                  Evening table spread · Prepared fresh in {CAFE_INFO.prepTimeText}
                </span>
                <span className="font-script text-base text-[var(--brand-gold)]">
                  {CAFE_INFO.taglines.cup}
                </span>
              </div>
            </div>

            {/* Overlapping Rotating Brand Seal (top-right poster stamp, clear of caption) */}
            <div className="pointer-events-none absolute -top-8 -right-3 hidden sm:block lg:-right-6">
              <EkCupKhushiSeal size={114} />
            </div>
          </motion.div>
        </div>
      </section>

      {/* 2. CONSTANT-VELOCITY MENU MARQUEE RIBBON */}
      <div
        className="marquee-wrapper overflow-hidden border-y border-[var(--border-dark)] bg-[var(--bg-espresso)] py-3.5 text-[var(--ink-on-dark)]"
        aria-label="Noob Cafe highlights"
      >
        <div className="marquee-track">
          {[0, 1].map((dup) => (
            <div
              key={dup}
              className="flex shrink-0 items-center gap-8 pr-8"
              aria-hidden={dup === 1}
            >
              {MARQUEE_ITEMS.map((text) => (
                <span
                  key={`${dup}-${text}`}
                  className="inline-flex items-center gap-8 text-sm font-semibold tracking-wide text-[var(--ink-on-dark)]"
                >
                  <span>{text}</span>
                  <span className="h-1.5 w-1.5 rounded-full bg-[var(--brand-gold)]" />
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* 3. ASYMMETRIC CROWD FAVORITES DINER LEDGER */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Narrative Anchor */}
          <div className="lg:sticky lg:top-24 lg:col-span-4">
            <h2 className="font-display text-3xl leading-tight font-extrabold text-[var(--ink-primary)] sm:text-4xl">
              Don&apos;t compare the price, compare the quality.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              Every plate is cooked to order in 15–20 minutes — from ₹15 Dudh
              Wali Chai to our signature Twisty Noob spiral potato and loaded
              Paneer Overload pizza.
            </p>
            <p className="font-script mt-4 text-2xl text-[var(--brand-crimson)]">
              Add items straight to your WhatsApp bag
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="pressable inline-flex min-h-[44px] items-center rounded-full bg-[var(--ink-primary)] px-6 text-sm font-bold text-[var(--ink-on-dark)] hover:bg-[var(--brand-crimson)]"
              >
                See All 32 Items
              </Link>
              <Link
                to="/visit"
                className="pressable inline-flex min-h-[44px] items-center rounded-full border border-[var(--border-warm-strong)] px-5 text-sm font-semibold text-[var(--ink-primary)] hover:border-[var(--ink-primary)]"
              >
                Delivery Info
              </Link>
            </div>
          </div>

          {/* Right Diner Board Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-8">
            {bestsellers.map((dish, idx) => {
              const qty = getItemQuantity(dish.id, false);
              const isFeatureWide = idx === 1 || idx === 5;

              return (
                <article
                  key={dish.id}
                  className={`hover-photo-zoom flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-paper-card)] p-4 sm:p-5 ${
                    isFeatureWide ? 'sm:col-span-2 sm:flex-row sm:items-center sm:gap-6' : ''
                  }`}
                >
                  <div className="flex min-w-0 items-center gap-3.5">
                    <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--border-warm)] bg-[var(--bg-paper-elevated)]">
                      <img
                        src={dish.image}
                        alt={`${dish.name} — ${dish.subtitle}`}
                        width={80}
                        height={80}
                        loading="lazy"
                        decoding="async"
                        className="h-full w-full object-cover"
                      />
                    </div>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-center gap-2">
                        <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                          {dish.name}
                        </h3>
                        {dish.badge && (
                          <span className="rounded-full bg-[var(--brand-gold)] px-2.5 py-0.5 text-xs font-extrabold text-[var(--ink-primary)]">
                            {dish.badge}
                          </span>
                        )}
                      </div>
                      <p className="mt-1 text-sm text-[var(--ink-muted)]">
                        {dish.subtitle}
                        {dish.cheeseEligible ? ' · Extra Cheese +₹20 available' : ''}
                      </p>
                    </div>
                  </div>

                  <div
                    className={`mt-4 flex items-center justify-between gap-4 ${
                      isFeatureWide ? 'sm:mt-0 sm:shrink-0' : ''
                    }`}
                  >
                    <span className="tabular-nums font-display text-2xl font-extrabold text-[var(--brand-crimson)]">
                      ₹{dish.price}
                    </span>

                    {qty === 0 ? (
                      <button
                        type="button"
                        onClick={() => addItem(dish)}
                        className="pressable inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--ink-primary)] px-4 text-xs font-bold text-[var(--ink-on-dark)] hover:bg-[var(--brand-crimson)]"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        Add to Bag
                      </button>
                    ) : (
                      <div className="inline-flex items-center rounded-full bg-[var(--brand-crimson)] p-1 text-[var(--ink-on-crimson)]">
                        <button
                          type="button"
                          onClick={() => updateQuantity(`${dish.id}::std`, -1)}
                          aria-label={`Remove one ${dish.name}`}
                          className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/15"
                        >
                          <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                        <span className="tabular-nums min-w-[26px] text-center text-xs font-extrabold">
                          {qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => addItem(dish)}
                          aria-label={`Add one more ${dish.name}`}
                          className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-black/15"
                        >
                          <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      </div>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. AFTER-DARK POP-CULTURE HANGOUT SHOWCASE (GPU IntersectionObserver reveal) */}
      <section className="dark-surface bg-[var(--bg-espresso)] py-16 text-[var(--ink-on-dark)] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.45, ease: [0.23, 1, 0.32, 1] }}
            className="flex flex-col justify-between gap-6 md:flex-row md:items-end"
          >
            <div className="max-w-2xl">
              <h2 className="font-display text-3xl leading-tight font-extrabold text-[var(--ink-on-dark)] sm:text-5xl">
                Come for food, stay for the walls &amp; warm evening lights.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-on-dark-muted)] sm:text-base">
                Naruto, Goku, Luffy, Jujutsu Kaisen, Deadpool, Porsche 911 GT3
                R, Lamborghini Temerario, pearl heart selfie mirror, and cozy
                amber LED lights — every corner is built for your group chat
                stories.
              </p>
            </div>
            <Link
              to="/vibe"
              className="pressable inline-flex min-h-[46px] shrink-0 items-center justify-center rounded-full bg-[var(--brand-gold)] px-6 text-sm font-extrabold text-[var(--ink-primary)] hover:bg-[var(--brand-gold-hover)]"
            >
              Tour All 4 Vibe Zones
            </Link>
          </motion.div>

          <div className="mt-10 grid gap-6 lg:grid-cols-12">
            {/* Anime Wall Wide Feature */}
            <motion.figure
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.48, delay: 0.05, ease: [0.23, 1, 0.32, 1] }}
              className="hover-photo-zoom overflow-hidden rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-espresso-elevated)] lg:col-span-7"
            >
              <div className="overflow-hidden">
                <img
                  src="/images/zone-anime-wall.jpg"
                  alt="Noob Cafe anime and manga poster collage wall with yellow and blue chairs and wooden ivy trellis"
                  width={1120}
                  height={840}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <figcaption className="p-5 sm:p-6">
                <h3 className="font-display text-xl font-bold text-[var(--ink-on-dark)]">
                  Anime, Manga &amp; Marvel Wall
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                  Monochrome manga panels, shonen legends, bright yellow &amp;
                  royal-blue chairs, tree-stump stools, and green ivy trellis
                  under warm ceiling strips.
                </p>
              </figcaption>
            </motion.figure>

            {/* Supercar Wall Vertical Companion */}
            <motion.figure
              initial={reduceMotion ? false : { opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.48, delay: 0.11, ease: [0.23, 1, 0.32, 1] }}
              className="hover-photo-zoom flex flex-col overflow-hidden rounded-2xl border border-[var(--border-dark)] bg-[var(--bg-espresso-elevated)] lg:col-span-5"
            >
              <div className="overflow-hidden">
                <img
                  src="/images/zone-supercar-wall.jpg"
                  alt="Noob Cafe supercar poster wall with dark wood paneling and miniature red RC truck prop on table"
                  width={1120}
                  height={840}
                  loading="lazy"
                  decoding="async"
                  className="aspect-[4/3] w-full object-cover"
                />
              </div>
              <figcaption className="flex flex-1 flex-col justify-between p-5 sm:p-6">
                <div>
                  <h3 className="font-display text-xl font-bold text-[var(--ink-on-dark)]">
                    Supercar Corner &amp; Table Props
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                    Porsche, Bugatti, Lamborghini &amp; Supra prints paired with
                    mini RC truck props and floral vases for clean table shots.
                  </p>
                </div>
                <Link
                  to="/vibe"
                  className="pressable mt-5 inline-flex items-center gap-2 text-sm font-bold text-[var(--brand-gold)] hover:underline"
                >
                  Try Day vs. Night Lighting Preview
                </Link>
              </figcaption>
            </motion.figure>
          </div>
        </div>
      </section>

      {/* 5. STUDENT DISCOUNT INTERACTIVE TICKET BAND (CRIMSON) */}
      <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
        <div className="overflow-hidden rounded-2xl bg-[var(--brand-crimson)] p-6 text-[var(--ink-on-crimson)] sm:p-10 lg:p-12">
          <div className="grid items-center gap-8 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 rounded-full bg-[var(--brand-gold)] px-3.5 py-1.5 text-xs font-extrabold text-[var(--ink-primary)]">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                Active Daily in Dongargaon
              </div>
              <h2 className="font-display mt-4 text-3xl leading-tight font-extrabold sm:text-5xl">
                10–15% off every time you bring your Student ID.
              </h2>
              <p className="mt-3 max-w-xl text-sm leading-relaxed text-[var(--ink-on-crimson-muted)] sm:text-base">
                College lecture over? Coaching break? Show your school or
                college ID card at Noob Cafe and save straight off your squad&apos;s
                bill.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  to="/menu"
                  onClick={() => setStudentDiscount(true)}
                  className="pressable inline-flex min-h-[46px] items-center rounded-full bg-[var(--brand-gold)] px-6 text-sm font-extrabold text-[var(--ink-primary)] hover:bg-[var(--brand-gold-hover)]"
                >
                  Order with Student Discount
                </Link>
                <Link
                  to="/story"
                  className="pressable inline-flex min-h-[46px] items-center rounded-full border border-white/35 px-5 text-sm font-bold text-[var(--ink-on-crimson)] hover:bg-white/10"
                >
                  View Student Squad Pass
                </Link>
              </div>
            </div>

            {/* Interactive Savings Calculator Ticket */}
            <div className="rounded-2xl bg-[var(--bg-paper)] p-5 text-[var(--ink-primary)] sm:p-6 lg:col-span-5">
              <div className="flex items-baseline justify-between gap-3">
                <label
                  htmlFor="student-bill-slider"
                  className="font-display text-lg font-bold"
                >
                  Check your squad savings
                </label>
                <span className="tabular-nums font-display text-2xl font-extrabold text-[var(--brand-crimson)]">
                  ₹{sampleBill}
                </span>
              </div>

              <input
                id="student-bill-slider"
                type="range"
                min={100}
                max={800}
                step={50}
                value={sampleBill}
                onChange={(e) => setSampleBill(Number(e.target.value))}
                className="mt-4 h-2 w-full cursor-pointer accent-[var(--brand-crimson)]"
              />

              <div className="mt-2 flex justify-between text-xs font-medium text-[var(--ink-muted)]">
                <span>₹100</span>
                <span>₹450</span>
                <span>₹800</span>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-[var(--border-warm)] pt-4">
                <div className="rounded-xl bg-[var(--bg-paper-elevated)] p-3">
                  <p className="text-xs font-semibold text-[var(--ink-muted)]">
                    You Save (10–15%)
                  </p>
                  <p className="tabular-nums font-display mt-0.5 text-xl font-extrabold text-[var(--pop-cobalt)]">
                    ₹{savings10}–₹{savings15}
                  </p>
                </div>
                <div className="rounded-xl bg-[var(--bg-paper-elevated)] p-3">
                  <p className="text-xs font-semibold text-[var(--ink-muted)]">
                    Approx. Payable
                  </p>
                  <p className="tabular-nums font-display mt-0.5 text-xl font-extrabold text-[var(--ink-primary)]">
                    ₹{sampleBill - savings15}–₹{sampleBill - savings10}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. VERIFIED GOOGLE 5.0 REVIEWS + QUICK VISIT STRIP */}
      <section className="mx-auto max-w-7xl px-4 pb-20 sm:px-6 lg:px-8">
        <div className="grid gap-8 lg:grid-cols-12">
          {/* Reviews Column */}
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <h2 className="font-display text-3xl font-extrabold text-[var(--ink-primary)]">
                  Rated 5.0 by Dongargaon foodies
                </h2>
                <p className="mt-1 text-sm text-[var(--ink-muted)]">
                  Perfect 5/5 scores across Food, Service &amp; Atmosphere on Google Maps.
                </p>
              </div>
              <a
                href={CAFE_INFO.googleReviewUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex min-h-[42px] items-center gap-1.5 rounded-full border border-[var(--border-warm-strong)] bg-[var(--bg-paper-card)] px-4 text-xs font-bold text-[var(--ink-primary)] hover:border-[var(--brand-crimson)]"
              >
                Leave a Google Review
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
            </div>

            <div className="mt-6 space-y-4">
              {VERIFIED_REVIEWS.map((review) => (
                <blockquote
                  key={review.id}
                  className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-paper-card)] p-6"
                >
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-1 text-[var(--brand-gold-deep)]" aria-label="5 out of 5 stars">
                      {Array.from({ length: review.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="h-4 w-4 fill-current"
                          aria-hidden="true"
                        />
                      ))}
                    </div>
                    <span className="text-xs font-semibold text-[var(--ink-muted)]">
                      Food 5/5 · Service 5/5 · Atmosphere 5/5
                    </span>
                  </div>
                  <p className="font-display mt-3 text-xl font-bold text-[var(--ink-primary)]">
                    &ldquo;{review.text}&rdquo;
                  </p>
                  <footer className="mt-3 text-sm font-semibold text-[var(--ink-muted)]">
                    — {review.author} · {review.timeAgo}
                  </footer>
                </blockquote>
              ))}
            </div>
          </div>

          {/* Drop By & Table QR Teaser Column */}
          <div className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-paper-elevated)] p-6 sm:p-8 lg:col-span-5">
            <div>
              <h2 className="font-display text-2xl font-extrabold text-[var(--ink-primary)]">
                Find us near Shani Mandir
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                {CAFE_INFO.addressFull}
              </p>

              <dl className="mt-6 space-y-3 border-y border-[var(--border-warm)] py-5 text-sm">
                <div className="flex justify-between gap-3">
                  <dt className="text-[var(--ink-muted)]">Hours</dt>
                  <dd className="font-bold text-[var(--ink-primary)]">
                    {CAFE_INFO.hoursDisplay}
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[var(--ink-muted)]">Call / WhatsApp</dt>
                  <dd className="tabular-nums font-bold text-[var(--brand-crimson)]">
                    <a href={`tel:${CAFE_INFO.phoneRaw}`}>{CAFE_INFO.phoneDisplay}</a>
                  </dd>
                </div>
                <div className="flex justify-between gap-3">
                  <dt className="text-[var(--ink-muted)]">Instagram</dt>
                  <dd className="font-bold text-[var(--ink-primary)]">
                    <a
                      href={CAFE_INFO.instagramUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 hover:text-[var(--brand-crimson)]"
                    >
                      <Instagram className="h-3.5 w-3.5" aria-hidden="true" />
                      {CAFE_INFO.handle}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href={CAFE_INFO.googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex min-h-[44px] flex-1 items-center justify-center gap-2 rounded-full bg-[var(--ink-primary)] px-5 text-sm font-bold text-[var(--ink-on-dark)] hover:bg-[var(--brand-crimson)]"
              >
                <MapPin className="h-4 w-4" aria-hidden="true" />
                Open Directions
              </a>
              <Link
                to="/visit"
                className="pressable inline-flex min-h-[44px] items-center justify-center rounded-full border border-[var(--border-warm-strong)] bg-[var(--bg-paper-card)] px-5 text-sm font-bold text-[var(--ink-primary)]"
              >
                Table QR Kit
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
