import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  MessageCircle,
  GraduationCap,
  Clock,
  Truck,
  Store,
  Package,
  Sparkles,
} from 'lucide-react';
import { CAFE_INFO } from '../../data/cafeData';
import { getMenuItemById } from '../../data/menuData';
import { OrderMode, useOrder } from '../../context/OrderContext';

const ORDER_MODES: { id: OrderMode; label: string; hint: string; icon: React.FC<{ className?: string }> }[] = [
  { id: 'delivery', label: 'Delivery', hint: '+₹10 parcel', icon: Truck },
  { id: 'parcel', label: 'Parcel', hint: '+₹10 pack', icon: Package },
  { id: 'dine-in', label: 'Dine-In', hint: 'At cafe', icon: Store },
];

const QUICK_ADD_IDS = ['dudh-wali-chai', 'paneer-cheese-maggie', 'twisty-noob'];

export const OrderBagDrawer: React.FC = () => {
  const {
    items,
    totalCount,
    itemsSubtotal,
    parcelFee,
    studentSavings,
    estimatedTotal,
    orderMode,
    studentDiscount,
    customerName,
    deliveryAddress,
    orderNotes,
    isBagOpen,
    setOrderMode,
    setStudentDiscount,
    setCustomerName,
    setDeliveryAddress,
    setOrderNotes,
    closeBag,
    addItem,
    updateQuantity,
    toggleExtraCheese,
    removeLine,
    clearBag,
    buildWhatsAppUrl,
  } = useOrder();

  const reduceMotion = useReducedMotion();

  useEffect(() => {
    if (!isBagOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeBag();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isBagOpen, closeBag]);

  return (
    <AnimatePresence>
      {isBagOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Your Noob Cafe Order Bag"
        >
          {/* Scrim */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22, ease: 'easeOut' }}
            onClick={closeBag}
            className="fixed inset-0 bg-[var(--scrim-dark)]"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={reduceMotion ? { opacity: 0 } : { x: '100%' }}
            animate={reduceMotion ? { opacity: 1 } : { x: 0 }}
            exit={reduceMotion ? { opacity: 0 } : { x: '100%' }}
            transition={{
              duration: reduceMotion ? 0.16 : 0.36,
              ease: [0.32, 0.72, 0, 1],
            }}
            style={{ boxShadow: 'var(--shadow-drawer)' }}
            className="relative z-10 flex h-full w-full max-w-md flex-col bg-[var(--bg-paper)] text-[var(--ink-primary)]"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-[var(--border-warm)] px-5 py-4">
              <div>
                <h2 className="font-display text-xl font-extrabold text-[var(--ink-primary)]">
                  Your Order Bag
                </h2>
                <p className="mt-0.5 flex items-center gap-1.5 text-xs font-medium text-[var(--ink-muted)]">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  Freshly prepared in {CAFE_INFO.prepTimeText}
                </p>
              </div>
              <div className="flex items-center gap-2">
                {items.length > 0 && (
                  <button
                    type="button"
                    onClick={clearBag}
                    className="pressable rounded-full px-3 py-1.5 text-xs font-semibold text-[var(--ink-muted)] hover:bg-[var(--bg-paper-elevated)] hover:text-[var(--brand-crimson)]"
                  >
                    Clear
                  </button>
                )}
                <button
                  type="button"
                  onClick={closeBag}
                  aria-label="Close order bag"
                  className="pressable inline-flex h-11 w-11 items-center justify-center rounded-full border border-[var(--border-warm)] bg-[var(--bg-paper-card)] text-[var(--ink-primary)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto overscroll-contain px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col justify-center py-6">
                  <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-paper-card)] p-6">
                    <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                      Bag is empty right now
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[var(--ink-muted)]">
                      Pick your chai, Maggie, snacks, or mocktails and send your
                      formatted order straight to Noob Cafe on WhatsApp.
                    </p>

                    <div className="mt-5 space-y-2.5">
                      <p className="text-xs font-bold text-[var(--ink-primary)]">
                        Quick starters from the menu:
                      </p>
                      {QUICK_ADD_IDS.map((id) => {
                        const dish = getMenuItemById(id);
                        if (!dish) return null;
                        return (
                          <div
                            key={dish.id}
                            className="flex items-center justify-between gap-3 rounded-xl border border-[var(--border-warm)] bg-[var(--bg-paper)] px-3 py-2.5"
                          >
                            <div className="flex min-w-0 items-center gap-3">
                              <img
                                src={dish.image}
                                alt={dish.name}
                                width={44}
                                height={44}
                                loading="lazy"
                                className="h-11 w-11 shrink-0 rounded-lg border border-[var(--border-warm)] object-cover"
                              />
                              <div className="min-w-0">
                                <p className="truncate text-sm font-bold text-[var(--ink-primary)]">
                                  {dish.name}
                                </p>
                                <p className="tabular-nums text-xs text-[var(--ink-muted)]">
                                  {dish.subtitle} · ₹{dish.price}
                                </p>
                              </div>
                            </div>
                            <button
                              type="button"
                              onClick={() => addItem(dish)}
                              className="pressable inline-flex min-h-[36px] items-center gap-1 rounded-full bg-[var(--brand-crimson)] px-3.5 text-xs font-bold text-[var(--ink-on-crimson)] hover:bg-[var(--brand-crimson-deep)]"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                              Add
                            </button>
                          </div>
                        );
                      })}
                    </div>

                    <Link
                      to="/menu"
                      onClick={closeBag}
                      className="pressable mt-5 flex min-h-[44px] w-full items-center justify-center rounded-full bg-[var(--ink-primary)] px-4 text-sm font-bold text-[var(--ink-on-dark)]"
                    >
                      Browse All 32 Menu Items
                    </Link>
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  {/* Order Mode Switch */}
                  <div>
                    <p className="mb-2 text-xs font-bold text-[var(--ink-muted)]">
                      Choose order type
                    </p>
                    <div className="grid grid-cols-3 gap-2">
                      {ORDER_MODES.map((mode) => {
                        const Icon = mode.icon;
                        const active = orderMode === mode.id;
                        return (
                          <button
                            key={mode.id}
                            type="button"
                            onClick={() => setOrderMode(mode.id)}
                            className={`pressable flex flex-col items-center justify-center gap-0.5 rounded-xl border px-2 py-2.5 text-center ${
                              active
                                ? 'border-[var(--brand-crimson)] bg-[var(--brand-crimson)] text-[var(--ink-on-crimson)]'
                                : 'border-[var(--border-warm)] bg-[var(--bg-paper-card)] text-[var(--ink-primary)]'
                            }`}
                          >
                            <Icon className="h-4 w-4" aria-hidden="true" />
                            <span className="text-xs font-bold">{mode.label}</span>
                            <span
                              className={`text-xs ${
                                active
                                  ? 'text-[var(--ink-on-crimson-muted)]'
                                  : 'text-[var(--ink-muted)]'
                              }`}
                            >
                              {mode.hint}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {/* Line Items */}
                  <div className="space-y-2.5">
                    <AnimatePresence mode="popLayout">
                      {items.map((line) => {
                        const unitPrice =
                          line.basePrice +
                          (line.extraCheese ? CAFE_INFO.extraCheeseCharge : 0);
                        return (
                          <motion.div
                            key={line.key}
                            layout={!reduceMotion}
                            initial={
                              reduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.96 }
                            }
                            animate={{ opacity: 1, scale: 1 }}
                            exit={
                              reduceMotion
                                ? { opacity: 0 }
                                : { opacity: 0, scale: 0.95 }
                            }
                            transition={{
                              duration: 0.2,
                              ease: [0.23, 1, 0.32, 1],
                            }}
                            className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-paper-card)] p-3.5"
                          >
                            <div className="flex items-start justify-between gap-3">
                              <div className="flex min-w-0 items-center gap-3">
                                <img
                                  src={`/images/menu/${line.itemId}.jpg`}
                                  alt={line.name}
                                  width={48}
                                  height={48}
                                  loading="lazy"
                                  className="h-12 w-12 shrink-0 rounded-lg border border-[var(--border-warm)] object-cover"
                                />
                                <div className="min-w-0">
                                  <h3 className="text-sm font-bold text-[var(--ink-primary)]">
                                    {line.name}
                                  </h3>
                                  <p className="text-xs text-[var(--ink-muted)]">
                                    {line.subtitle}
                                  </p>
                                </div>
                              </div>
                              <div className="flex items-center gap-2">
                                <span className="tabular-nums text-sm font-extrabold text-[var(--ink-primary)]">
                                  ₹{unitPrice * line.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => removeLine(line.key)}
                                  aria-label={`Remove ${line.name}`}
                                  className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-muted)] hover:bg-[var(--bg-paper-elevated)] hover:text-[var(--brand-crimson)]"
                                >
                                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </div>

                            <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
                              {line.cheeseEligible ? (
                                <button
                                  type="button"
                                  onClick={() => toggleExtraCheese(line.key)}
                                  className={`pressable inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-xs font-semibold ${
                                    line.extraCheese
                                      ? 'border-[var(--brand-gold-deep)] bg-[var(--brand-gold)] text-[var(--ink-primary)]'
                                      : 'border-[var(--border-warm)] bg-[var(--bg-paper)] text-[var(--ink-muted)]'
                                  }`}
                                >
                                  <Sparkles className="h-3 w-3" aria-hidden="true" />
                                  {line.extraCheese
                                    ? 'Extra Cheese (+₹20)'
                                    : '+ Extra Cheese (₹20)'}
                                </button>
                              ) : (
                                <span className="text-xs text-[var(--ink-muted)]">
                                  ₹{line.basePrice} each
                                </span>
                              )}

                              {/* Quantity Stepper */}
                              <div className="inline-flex items-center rounded-full border border-[var(--border-warm)] bg-[var(--bg-paper)] p-0.5">
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(line.key, -1)}
                                  aria-label={`Decrease quantity of ${line.name}`}
                                  className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-primary)] hover:bg-[var(--bg-paper-elevated)]"
                                >
                                  <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                                <span className="tabular-nums min-w-[26px] text-center text-xs font-bold">
                                  {line.quantity}
                                </span>
                                <button
                                  type="button"
                                  onClick={() => updateQuantity(line.key, 1)}
                                  aria-label={`Increase quantity of ${line.name}`}
                                  className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--ink-primary)] hover:bg-[var(--bg-paper-elevated)]"
                                >
                                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                                </button>
                              </div>
                            </div>
                          </motion.div>
                        );
                      })}
                    </AnimatePresence>
                  </div>

                  {/* Student Discount Toggle */}
                  <label className="pressable flex cursor-pointer items-center justify-between gap-3 rounded-2xl border border-[var(--pop-cobalt)]/25 bg-[var(--pop-cobalt)]/8 px-4 py-3">
                    <div className="flex items-start gap-2.5">
                      <GraduationCap
                        className="mt-0.5 h-5 w-5 shrink-0 text-[var(--pop-cobalt)]"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="text-sm font-bold text-[var(--ink-primary)]">
                          Student Discount (10–15% OFF)
                        </p>
                        <p className="text-xs text-[var(--ink-muted)]">
                          Show valid school/college ID at cafe or delivery
                        </p>
                      </div>
                    </div>
                    <input
                      type="checkbox"
                      checked={studentDiscount}
                      onChange={(e) => setStudentDiscount(e.target.checked)}
                      className="h-5 w-5 accent-[var(--pop-cobalt)]"
                    />
                  </label>

                  {/* Customer Details */}
                  <div className="space-y-3 rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-paper-card)] p-4">
                    <div>
                      <label
                        htmlFor="bag-name"
                        className="mb-1 block text-xs font-bold text-[var(--ink-primary)]"
                      >
                        Your Name
                      </label>
                      <input
                        id="bag-name"
                        name="customerName"
                        type="text"
                        autoComplete="name"
                        value={customerName}
                        onChange={(e) => setCustomerName(e.target.value)}
                        placeholder="e.g., Rahul Verma…"
                        className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-paper)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75"
                      />
                    </div>

                    {orderMode === 'delivery' && (
                      <div>
                        <label
                          htmlFor="bag-address"
                          className="mb-1 block text-xs font-bold text-[var(--ink-primary)]"
                        >
                          Dongargaon Address / Landmark
                        </label>
                        <input
                          id="bag-address"
                          name="streetAddress"
                          type="text"
                          autoComplete="street-address"
                          value={deliveryAddress}
                          onChange={(e) => setDeliveryAddress(e.target.value)}
                          placeholder="e.g., Near Shani Mandir, Main Road…"
                          className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-paper)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75"
                        />
                      </div>
                    )}

                    <div>
                      <label
                        htmlFor="bag-notes"
                        className="mb-1 block text-xs font-bold text-[var(--ink-primary)]"
                      >
                        Spice / Cooking Note (optional)
                      </label>
                      <input
                        id="bag-notes"
                        name="orderNotes"
                        type="text"
                        autoComplete="off"
                        value={orderNotes}
                        onChange={(e) => setOrderNotes(e.target.value)}
                        placeholder="e.g., Less spicy Maggie, extra hot chai…"
                        className="w-full rounded-xl border border-[var(--border-warm)] bg-[var(--bg-paper)] px-3.5 py-2.5 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]/75"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Footer Checkout Summary */}
            {items.length > 0 && (
              <div className="border-t border-[var(--border-warm)] bg-[var(--bg-paper-card)] px-5 py-4">
                <div className="space-y-1.5 text-sm">
                  <div className="flex justify-between text-[var(--ink-muted)]">
                    <span>Items ({totalCount})</span>
                    <span className="tabular-nums font-semibold text-[var(--ink-primary)]">
                      ₹{itemsSubtotal}
                    </span>
                  </div>
                  {parcelFee > 0 && (
                    <div className="flex justify-between text-[var(--ink-muted)]">
                      <span>Parcel Charges</span>
                      <span className="tabular-nums font-semibold text-[var(--ink-primary)]">
                        ₹{parcelFee}
                      </span>
                    </div>
                  )}
                  {studentDiscount && studentSavings > 0 && (
                    <div className="flex justify-between text-[var(--pop-cobalt)]">
                      <span>Est. Student Discount (10%+)</span>
                      <span className="tabular-nums font-bold">
                        -₹{studentSavings}
                      </span>
                    </div>
                  )}
                  <div className="flex justify-between border-t border-[var(--border-warm)] pt-2 text-base font-extrabold text-[var(--ink-primary)]">
                    <span>Estimated Total</span>
                    <span className="tabular-nums">₹{estimatedTotal}</span>
                  </div>
                </div>

                <a
                  href={buildWhatsAppUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="pressable mt-3.5 flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[var(--brand-crimson)] px-5 text-sm font-bold text-[var(--ink-on-crimson)] hover:bg-[var(--brand-crimson-deep)]"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  Send Order on WhatsApp ({CAFE_INFO.phoneRaw})
                </a>
              </div>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  );
};
