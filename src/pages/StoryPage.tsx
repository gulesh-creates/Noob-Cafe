import React from 'react';
import { Link } from 'react-router-dom';
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from 'motion/react';
import { GraduationCap, Instagram, Check, Sparkles } from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import { useOrder } from '../context/OrderContext';
import { NoobLogo } from '../components/brand/NoobLogo';

const KITCHEN_PILLARS = [
  {
    title: 'Cooked fresh in 15–20 minutes',
    detail:
      'No stale counter warmers. Whether you order Simple Maggie, Paneer Overload Pizza, or crispy Twisty Noob, everything hits the pan fresh for your table.',
  },
  {
    title: 'Honest pocket-friendly pricing (₹15–₹150)',
    detail:
      'Great cafe hangout nights should not require a big-city bill. Grab Dudh Wali Chai at ₹15, Hot Coffee at ₹20, Mocktails at ₹70, or a full Pizza from ₹99.',
  },
  {
    title: 'Friendly Dongargaon hospitality',
    detail:
      'Guests on Google rate us 5.0/5 across Food, Service, and Atmosphere — calling Noob Cafe one of the friendliest places to hang out in town.',
  },
  {
    title: 'Dine-in, Parcel, and Home Delivery',
    detail:
      'Stay for the anime & supercar walls, pack snacks for ₹10 parcel charge, or message us on WhatsApp (8085226486) for doorstep delivery across Dongargaon.',
  },
];

export const StoryPage: React.FC = () => {
  const { setStudentDiscount } = useOrder();
  const reduceMotion = useReducedMotion();

  // Spring-driven decorative 3D tilt for the Student Squad Pass (emil-design-eng pattern)
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const rotateX = useSpring(useTransform(pointerY, [-0.5, 0.5], [7, -7]), {
    stiffness: 180,
    damping: 18,
  });
  const rotateY = useSpring(useTransform(pointerX, [-0.5, 0.5], [-9, 9]), {
    stiffness: 180,
    damping: 18,
  });

  const handleCardPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (reduceMotion || e.pointerType !== 'mouse') return;
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5;
    const y = (e.clientY - rect.top) / rect.height - 0.5;
    pointerX.set(x);
    pointerY.set(y);
  };

  const handleCardPointerLeave = () => {
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div>
      {/* 1. FOUNDER MANIFESTO EDITORIAL OPENING */}
      <section className="mx-auto max-w-7xl px-4 pt-10 pb-16 sm:px-6 sm:pt-16 sm:pb-24 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-4xl leading-[1.06] font-extrabold text-[var(--ink-primary)] sm:text-5xl lg:text-6xl">
              &ldquo;Looking for serious people who want to build memories, not
              just relationships. I&apos;ve opened a cafe.&rdquo;
            </h1>
            <p className="mt-5 max-w-2xl text-base leading-relaxed text-[var(--ink-muted)] sm:text-lg">
              Started by <span className="font-bold text-[var(--ink-primary)]">{CAFE_INFO.founderHandle}</span>{' '}
              right on Shani Mandir Road, Noob Cafe was born from a simple wish:
              giving Dongargaon&apos;s students and young crowds a warm,
              aesthetic hangout adda where the food tastes memorable and the
              vibe feels like your own living room.
            </p>
            <p className="font-script mt-4 text-3xl text-[var(--brand-crimson)]">
              &ldquo;{CAFE_INFO.taglines.bio}&rdquo;
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/menu"
                className="pressable inline-flex min-h-[46px] items-center rounded-full bg-[var(--brand-crimson)] px-6 text-sm font-bold text-[var(--ink-on-crimson)] hover:bg-[var(--brand-crimson-deep)]"
              >
                Explore the Menu
              </Link>
              <a
                href={CAFE_INFO.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="pressable inline-flex min-h-[46px] items-center gap-2 rounded-full border border-[var(--border-warm-strong)] bg-[var(--bg-paper-card)] px-5 text-sm font-bold text-[var(--ink-primary)]"
              >
                <Instagram className="h-4 w-4 text-[var(--brand-crimson)]" aria-hidden="true" />
                Follow {CAFE_INFO.handle}
              </a>
            </div>
          </div>

          <div className="lg:col-span-5">
            <figure
              style={{ boxShadow: 'var(--shadow-photo)' }}
              className="overflow-hidden rounded-2xl bg-[var(--bg-espresso)]"
            >
              <img
                src="/images/zone-supercar-wall.jpg"
                alt="Inside Noob Cafe Dongargaon showing supercar posters, dark wood paneling, roses, and colorful yellow and blue chairs"
                width={1200}
                height={900}
                className="aspect-[4/3] w-full object-cover"
              />
              <figcaption className="px-5 py-3.5 text-xs font-medium text-[var(--ink-on-dark-muted)]">
                &ldquo;{CAFE_INFO.taglines.counter}&rdquo; — Shani Mandir Road,
                near Lalli Traders, Dongargaon
              </figcaption>
            </figure>
          </div>
        </div>
      </section>

      {/* 2. HOW WE RUN THE CAFE (CLEAN EDITORIAL LEDGER) */}
      <section className="border-y border-[var(--border-warm)] bg-[var(--bg-paper-card)] py-16 sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-extrabold text-[var(--ink-primary)] sm:text-4xl">
              Why Dongargaon keeps coming back
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
              Good cafes are built on small promises kept every day — hot cups,
              fresh cheese pulls, fair prices, and welcoming tables.
            </p>
          </div>

          <div className="mt-10 grid gap-x-10 gap-y-8 md:grid-cols-2">
            {KITCHEN_PILLARS.map((pillar) => (
              <div
                key={pillar.title}
                className="border-t border-[var(--border-warm-strong)] pt-5"
              >
                <h3 className="font-display text-xl font-bold text-[var(--ink-primary)]">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--ink-muted)]">
                  {pillar.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE 3D SPRING-TILT STUDENT SQUAD PASS */}
      <section className="dark-surface bg-[var(--bg-espresso)] py-16 text-[var(--ink-on-dark)] sm:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-12">
            {/* Interactive Tilt Card */}
            <div className="flex justify-center lg:col-span-6">
              <div
                onPointerMove={handleCardPointerMove}
                onPointerLeave={handleCardPointerLeave}
                style={{ perspective: 900 }}
                className="w-full max-w-md cursor-default"
              >
                <motion.div
                  style={
                    reduceMotion
                      ? undefined
                      : {
                          rotateX,
                          rotateY,
                          transformStyle: 'preserve-3d',
                          boxShadow: 'var(--shadow-photo)',
                        }
                  }
                  className="relative overflow-hidden rounded-2xl border border-white/15 bg-[var(--brand-crimson)] p-6 text-[var(--ink-on-crimson)] sm:p-7"
                >
                  {/* Top Bar */}
                  <div className="flex items-start justify-between gap-4">
                    <NoobLogo variant="crimson" size="sm" />
                    <span className="inline-flex items-center gap-1 rounded-full bg-[var(--brand-gold)] px-3 py-1 text-xs font-extrabold text-[var(--ink-primary)]">
                      <GraduationCap className="h-3.5 w-3.5" aria-hidden="true" />
                      STUDENT PASS
                    </span>
                  </div>

                  {/* Center Discount Statement */}
                  <div className="mt-7 border-y border-white/20 py-5">
                    <p className="font-display text-4xl font-extrabold text-[var(--brand-gold)] sm:text-5xl">
                      10–15% OFF
                    </p>
                    <p className="mt-1.5 text-sm font-semibold text-[var(--ink-on-crimson)]">
                      Valid daily on dine-in &amp; squad hangouts
                    </p>
                  </div>

                  {/* Bottom Details */}
                  <div className="mt-5 flex items-end justify-between gap-4 text-xs text-[var(--ink-on-crimson-muted)]">
                    <div>
                      <p className="font-bold text-[var(--ink-on-crimson)]">
                        Noob Cafe Dongargaon
                      </p>
                      <p>Shani Mandir Rd · 11 AM – 10 PM</p>
                    </div>
                    <span className="font-script text-xl text-[var(--brand-gold)]">
                      Eat. Chill. Repeat.
                    </span>
                  </div>
                </motion.div>
              </div>
            </div>

            {/* Instructions Column */}
            <div className="lg:col-span-6">
              <h2 className="font-display text-3xl leading-tight font-extrabold sm:text-4xl">
                Bring your Student ID, unlock instant squad savings.
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[var(--ink-on-dark-muted)] sm:text-base">
                Students are the heartbeat of Noob Cafe. Whether you&apos;re
                splitting a Paneer Overload Pizza or grabbing ₹15 chai after
                tuition, we keep your hangout budget light.
              </p>

              <ul className="mt-6 space-y-3 text-sm text-[var(--ink-on-dark)]">
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-gold)]"
                    aria-hidden="true"
                  />
                  <span>
                    Carry any valid school, coaching, or college ID card.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-gold)]"
                    aria-hidden="true"
                  />
                  <span>
                    Enjoy 10–15% OFF on your order — works alongside our digital
                    WhatsApp menu too.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-[var(--brand-gold)]"
                    aria-hidden="true"
                  />
                  <span>
                    Hover or move your cursor over the pass to see the spring
                    tilt preview.
                  </span>
                </li>
              </ul>

              <div className="mt-8 flex flex-wrap gap-3">
                <Link
                  to="/menu"
                  onClick={() => setStudentDiscount(true)}
                  className="pressable inline-flex min-h-[48px] items-center gap-2 rounded-full bg-[var(--brand-gold)] px-6 text-sm font-extrabold text-[var(--ink-primary)] hover:bg-[var(--brand-gold-hover)]"
                >
                  <Sparkles className="h-4 w-4" aria-hidden="true" />
                  Apply Student Discount on Menu
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
