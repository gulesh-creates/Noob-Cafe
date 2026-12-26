import React, { useEffect } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { MotionConfig } from 'motion/react';
import { ShoppingBag } from 'lucide-react';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { OrderBagDrawer } from './OrderBagDrawer';
import { ToastBar } from './ToastBar';
import { useOrder } from '../../context/OrderContext';

export const AppShell: React.FC = () => {
  const { pathname } = useLocation();
  const { totalCount, itemsSubtotal, isBagOpen, openBag } = useOrder();

  // Instant scroll-to-top on route transitions using native compositor scroll
  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior });
  }, [pathname]);

  return (
    <MotionConfig reducedMotion="user">
      <div className="flex min-h-screen flex-col bg-[var(--bg-paper)] text-[var(--ink-primary)]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-[var(--brand-crimson)] focus:px-4 focus:py-2 focus:text-sm focus:font-bold focus:text-white"
        >
          Skip to content
        </a>

        <Navbar />

        <main id="main-content" className="flex-1">
          <Outlet />
        </main>

        <Footer />
        <OrderBagDrawer />
        <ToastBar />

        {/* Mobile Floating Bag Strip when items are in bag */}
        {totalCount > 0 && !isBagOpen && (
          <div className="fixed right-4 bottom-4 left-4 z-30 sm:hidden">
            <button
              type="button"
              onClick={openBag}
              style={{ boxShadow: 'var(--shadow-photo)' }}
              className="pressable flex min-h-[52px] w-full items-center justify-between rounded-full bg-[var(--brand-crimson)] px-5 text-sm font-bold text-[var(--ink-on-crimson)]"
            >
              <span className="inline-flex items-center gap-2">
                <ShoppingBag className="h-4 w-4" aria-hidden="true" />
                <span className="tabular-nums">
                  {totalCount} {totalCount === 1 ? 'item' : 'items'} in bag
                </span>
              </span>
              <span className="tabular-nums rounded-full bg-[var(--brand-gold)] px-3 py-1 text-xs font-extrabold text-[var(--ink-primary)]">
                ₹{itemsSubtotal} · Order
              </span>
            </button>
          </div>
        )}
      </div>
    </MotionConfig>
  );
};
