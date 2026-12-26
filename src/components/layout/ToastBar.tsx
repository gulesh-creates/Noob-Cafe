import React from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import { useOrder } from '../../context/OrderContext';

export const ToastBar: React.FC = () => {
  const { toast, dismissToast, openBag, isBagOpen } = useOrder();
  const reduceMotion = useReducedMotion();

  return (
    <div
      className="pointer-events-none fixed right-4 bottom-5 left-4 z-50 flex justify-center sm:right-6 sm:left-auto sm:justify-end"
      aria-live="polite"
    >
      <AnimatePresence>
        {toast && !isBagOpen && (
          <motion.div
            key={toast.id}
            initial={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 20, scale: 0.96 }
            }
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={
              reduceMotion
                ? { opacity: 0 }
                : { opacity: 0, y: 16, scale: 0.96 }
            }
            transition={{ duration: 0.24, ease: [0.23, 1, 0.32, 1] }}
            style={{ boxShadow: 'var(--shadow-photo)' }}
            className="pointer-events-auto flex items-center gap-3 rounded-full bg-[var(--bg-espresso)] py-2.5 pr-3 pl-4 text-sm font-medium text-[var(--ink-on-dark)]"
          >
            <CheckCircle2
              className="h-4 w-4 shrink-0 text-[var(--brand-gold)]"
              aria-hidden="true"
            />
            <span className="max-w-[230px] truncate sm:max-w-xs">
              {toast.message}
            </span>
            {toast.showBagAction && (
              <button
                type="button"
                onClick={() => {
                  dismissToast();
                  openBag();
                }}
                className="pressable rounded-full bg-[var(--brand-gold)] px-3 py-1 text-xs font-extrabold text-[var(--ink-primary)]"
              >
                View Bag
              </button>
            )}
            <button
              type="button"
              onClick={dismissToast}
              aria-label="Dismiss notification"
              className="pressable inline-flex h-7 w-7 items-center justify-center rounded-full text-[var(--ink-on-dark-muted)] hover:text-[var(--ink-on-dark)]"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
