import React, { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Menu, ShoppingBag, X, Phone } from 'lucide-react';
import { NoobLogo } from '../brand/NoobLogo';
import { CAFE_INFO, getCafeOpenStatus } from '../../data/cafeData';
import { useOrder } from '../../context/OrderContext';

const NAV_LINKS = [
  { to: '/', label: 'Home' },
  { to: '/menu', label: 'Menu' },
  { to: '/vibe', label: 'The Vibe' },
  { to: '/story', label: 'Our Story' },
  { to: '/visit', label: 'Visit & QR' },
];

const routePrefetchers: Record<string, () => Promise<unknown>> = {
  '/menu': () => import('../../pages/MenuPage'),
  '/vibe': () => import('../../pages/VibePage'),
  '/story': () => import('../../pages/StoryPage'),
  '/visit': () => import('../../pages/VisitPage'),
};

function prefetchRoute(path: string) {
  const loader = routePrefetchers[path];
  if (loader) {
    void loader();
  }
}

export const Navbar: React.FC = () => {
  const location = useLocation();
  const { totalCount, itemsSubtotal, openBag } = useOrder();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [status, setStatus] = useState(() => getCafeOpenStatus());
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStatus(getCafeOpenStatus());
    }, 60000);
    return () => window.clearInterval(id);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="sticky top-0 z-40 border-b border-[var(--border-warm)] bg-[var(--bg-paper)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
        {/* Brand Logo */}
        <Link
          to="/"
          aria-label="Noob Cafe Dongargaon — Home"
          className="pressable inline-flex items-center rounded-lg py-0.5"
        >
          <NoobLogo variant="dark" size="sm" />
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {NAV_LINKS.map((item) => {
            const isActive =
              item.to === '/'
                ? location.pathname === '/'
                : location.pathname.startsWith(item.to);

            return (
              <Link
                key={item.to}
                to={item.to}
                onMouseEnter={() => prefetchRoute(item.to)}
                onFocus={() => prefetchRoute(item.to)}
                className={`pressable relative rounded-full px-4 py-2 text-sm font-semibold ${
                  isActive
                    ? 'text-[var(--brand-crimson)]'
                    : 'text-[var(--ink-primary)] hover:text-[var(--brand-crimson)]'
                }`}
              >
                {item.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-active-underline"
                    transition={{
                      duration: reduceMotion ? 0 : 0.22,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="absolute right-3 bottom-1 left-3 h-0.5 rounded-full bg-[var(--brand-crimson)]"
                  />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-3">
          {/* Live IST Open Pill */}
          <span
            className="hidden items-center gap-2 rounded-full border border-[var(--border-warm)] bg-[var(--bg-paper-card)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)] lg:inline-flex"
            title={status.detail}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                status.isOpen
                  ? 'bg-[var(--status-open)]'
                  : 'bg-[var(--glow-amber)]'
              }`}
            />
            {status.label}
          </span>

          {/* Order Bag Trigger */}
          <button
            type="button"
            onClick={openBag}
            aria-label={`Open order bag, ${totalCount} items`}
            className="pressable inline-flex min-h-[44px] items-center gap-2 rounded-full bg-[var(--brand-crimson)] px-4 py-2 text-sm font-semibold text-[var(--ink-on-crimson)] hover:bg-[var(--brand-crimson-deep)]"
          >
            <ShoppingBag className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Bag</span>
            <span
              className="tabular-nums inline-flex min-w-[22px] items-center justify-center rounded-full bg-[var(--brand-gold)] px-1.5 py-0.5 text-xs font-extrabold text-[var(--ink-primary)]"
              aria-live="polite"
            >
              {totalCount}
            </span>
            {itemsSubtotal > 0 && (
              <span className="tabular-nums hidden text-xs font-bold text-[var(--ink-on-crimson-muted)] sm:inline">
                ₹{itemsSubtotal}
              </span>
            )}
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-warm)] bg-[var(--bg-paper-card)] text-[var(--ink-primary)] md:hidden"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={
              reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }
            }
            animate={{ opacity: 1, y: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.2, ease: [0.23, 1, 0.32, 1] }}
            className="border-t border-[var(--border-warm)] bg-[var(--bg-paper-card)] px-4 py-4 md:hidden"
          >
            <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
              {NAV_LINKS.map((item) => {
                const isActive =
                  item.to === '/'
                    ? location.pathname === '/'
                    : location.pathname.startsWith(item.to);
                return (
                  <Link
                    key={item.to}
                    to={item.to}
                    className={`pressable flex min-h-[44px] items-center justify-between rounded-xl px-4 py-2.5 text-base font-semibold ${
                      isActive
                        ? 'bg-[var(--brand-crimson)] text-[var(--ink-on-crimson)]'
                        : 'text-[var(--ink-primary)] hover:bg-[var(--bg-paper-elevated)]'
                    }`}
                  >
                    <span>{item.label}</span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-warm)] pt-3 text-sm">
              <span className="inline-flex items-center gap-2 font-semibold text-[var(--ink-primary)]">
                <span
                  className={`h-2 w-2 rounded-full ${
                    status.isOpen
                      ? 'bg-[var(--status-open)]'
                      : 'bg-[var(--glow-amber)]'
                  }`}
                />
                {status.label} · {CAFE_INFO.hoursDisplay}
              </span>
              <a
                href={`tel:${CAFE_INFO.phoneRaw}`}
                className="pressable inline-flex items-center gap-1.5 font-semibold text-[var(--brand-crimson)]"
              >
                <Phone className="h-4 w-4" aria-hidden="true" />
                {CAFE_INFO.phoneRaw}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};
