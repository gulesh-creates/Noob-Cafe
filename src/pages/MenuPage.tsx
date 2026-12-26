import React, { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion, useReducedMotion } from 'motion/react';
import {
  Search,
  Plus,
  Minus,
  Sparkles,
  Clock,
  Package,
  X,
  Users,
} from 'lucide-react';
import { CAFE_INFO } from '../data/cafeData';
import {
  MENU_CATEGORIES,
  MENU_ITEMS,
  MOOD_COMBOS,
  MenuCategoryId,
  MenuItem,
} from '../data/menuData';
import { useOrder } from '../context/OrderContext';

type BudgetFilter = 'all' | 'under-50' | 'under-100';

export const MenuPage: React.FC = () => {
  const { addItem, addCombo, updateQuantity, getItemQuantity, getItemTotalQuantity } =
    useOrder();
  const [searchParams, setSearchParams] = useSearchParams();
  const rawCategory = searchParams.get('category');
  const selectedCategory: 'all' | MenuCategoryId = MENU_CATEGORIES.some(
    (c) => c.id === rawCategory
  )
    ? (rawCategory as MenuCategoryId)
    : 'all';

  const setSelectedCategory = (next: 'all' | MenuCategoryId) => {
    if (next === 'all') {
      searchParams.delete('category');
      setSearchParams(searchParams, { replace: true });
    } else {
      setSearchParams({ category: next }, { replace: true });
    }
  };
  const [searchQuery, setSearchQuery] = useState('');
  const [budget, setBudget] = useState<BudgetFilter>('all');
  const [cheeseToggledIds, setCheeseToggledIds] = useState<Record<string, boolean>>({});
  const reduceMotion = useReducedMotion();

  const toggleItemCheesePref = (id: string) => {
    setCheeseToggledIds((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  const filteredItems = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MENU_ITEMS.filter((item) => {
      if (selectedCategory !== 'all' && item.category !== selectedCategory) {
        return false;
      }
      if (budget === 'under-50' && item.price > 50) return false;
      if (budget === 'under-100' && item.price > 100) return false;
      if (q) {
        const hay = `${item.name} ${item.subtitle} ${item.category}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }, [selectedCategory, searchQuery, budget]);

  const groupedCategories = useMemo(() => {
    const categoriesToShow =
      selectedCategory === 'all'
        ? MENU_CATEGORIES
        : MENU_CATEGORIES.filter((c) => c.id === selectedCategory);

    return categoriesToShow
      .map((category) => ({
        category,
        items: filteredItems.filter((item) => item.category === category.id),
      }))
      .filter((group) => group.items.length > 0);
  }, [filteredItems, selectedCategory]);

  const renderDishRow = (item: MenuItem) => {
    const wantCheese = Boolean(item.cheeseEligible && cheeseToggledIds[item.id]);
    const qtyForSelectedVariant = getItemQuantity(item.id, wantCheese);
    const totalQtyForDish = getItemTotalQuantity(item.id);
    const displayPrice =
      item.price + (wantCheese ? CAFE_INFO.extraCheeseCharge : 0);

    return (
      <div
        key={item.id}
        className="hover-photo-zoom flex flex-col justify-between gap-4 border-b border-[var(--border-warm)] py-4 last:border-b-0 sm:flex-row sm:items-center"
      >
        <div className="flex min-w-0 flex-1 items-start gap-3.5 sm:items-center sm:gap-4">
          {/* Square Dish / Drink Image */}
          <div className="h-20 w-20 shrink-0 overflow-hidden rounded-xl border border-[var(--border-warm)] bg-[var(--bg-paper-elevated)] sm:h-24 sm:w-24">
            <img
              src={item.image}
              alt={`${item.name} — ${item.subtitle}`}
              width={96}
              height={96}
              loading="lazy"
              decoding="async"
              className="h-full w-full object-cover"
            />
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h3 className="font-display text-lg font-bold text-[var(--ink-primary)]">
                {item.name}
              </h3>
              {item.badge && (
                <span className="rounded-full bg-[var(--brand-gold)] px-2.5 py-0.5 text-xs font-extrabold text-[var(--ink-primary)]">
                  {item.badge}
                </span>
              )}
              {totalQtyForDish > 0 && qtyForSelectedVariant === 0 && (
                <span className="tabular-nums rounded-full bg-[var(--bg-paper-elevated)] px-2.5 py-0.5 text-xs font-bold text-[var(--brand-crimson)]">
                  {totalQtyForDish} in bag
                </span>
              )}
            </div>
            <p className="mt-0.5 text-sm text-[var(--ink-muted)]">
              {item.subtitle}
            </p>

            {item.cheeseEligible && (
              <button
                type="button"
                onClick={() => toggleItemCheesePref(item.id)}
                aria-pressed={wantCheese}
                className={`pressable mt-2 inline-flex items-center gap-1.5 rounded-full border px-3 py-1 text-xs font-semibold ${
                  wantCheese
                    ? 'border-[var(--brand-gold-deep)] bg-[var(--brand-gold)] text-[var(--ink-primary)]'
                    : 'border-[var(--border-warm)] bg-[var(--bg-paper)] text-[var(--ink-muted)] hover:border-[var(--border-warm-strong)]'
                }`}
              >
                <Sparkles className="h-3 w-3" aria-hidden="true" />
                {wantCheese ? 'Extra Cheese Added (+₹20)' : '+ Extra Cheese (₹20)'}
              </button>
            )}
          </div>
        </div>

        <div className="flex items-center justify-between gap-4 pl-0 sm:justify-end">
          <span className="tabular-nums font-display text-xl font-extrabold text-[var(--ink-primary)]">
            ₹{displayPrice}
          </span>

          {qtyForSelectedVariant === 0 ? (
            <button
              type="button"
              onClick={() => addItem(item, wantCheese)}
              className="pressable inline-flex min-h-[42px] min-w-[96px] items-center justify-center gap-1.5 rounded-full bg-[var(--brand-crimson)] px-4 text-xs font-bold text-[var(--ink-on-crimson)] hover:bg-[var(--brand-crimson-deep)]"
            >
              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              Add
            </button>
          ) : (
            <div className="inline-flex min-w-[96px] items-center justify-between rounded-full bg-[var(--ink-primary)] p-1 text-[var(--ink-on-dark)]">
              <button
                type="button"
                onClick={() =>
                  updateQuantity(
                    `${item.id}::${wantCheese ? 'cheese' : 'std'}`,
                    -1
                  )
                }
                aria-label={`Remove one ${item.name}`}
                className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
              >
                <Minus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
              <span className="tabular-nums px-1.5 text-xs font-extrabold">
                {qtyForSelectedVariant}
              </span>
              <button
                type="button"
                onClick={() => addItem(item, wantCheese)}
                aria-label={`Add one more ${item.name}`}
                className="pressable inline-flex h-8 w-8 items-center justify-center rounded-full hover:bg-white/15"
              >
                <Plus className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          )}
        </div>
      </div>
    );
  };

  return (
    <div className="pb-24">
      {/* Compact Header Band */}
      <section className="border-b border-[var(--border-warm)] bg-[var(--bg-paper-card)]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <div>
              <h1 className="font-display text-4xl font-extrabold text-[var(--ink-primary)] sm:text-5xl">
                Good food, better mood.
              </h1>
              <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[var(--ink-muted)] sm:text-base">
                All 32 items straight from Noob Cafe&apos;s counter menu (₹15–₹150).
                Tap dishes to build your bag and send directly on WhatsApp for
                dine-in, parcel, or Dongargaon home delivery.
              </p>
            </div>

            <div className="flex flex-wrap gap-3 text-xs font-semibold text-[var(--ink-primary)]">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-paper)] px-3.5 py-2">
                <Clock className="h-3.5 w-3.5 text-[var(--brand-crimson)]" aria-hidden="true" />
                Prep: {CAFE_INFO.prepTimeText}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[var(--border-warm)] bg-[var(--bg-paper)] px-3.5 py-2">
                <Package className="h-3.5 w-3.5 text-[var(--brand-crimson)]" aria-hidden="true" />
                Parcel: ₹{CAFE_INFO.parcelCharge}
              </span>
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--brand-gold)] px-3.5 py-2 font-extrabold">
                Students: {CAFE_INFO.studentDiscountLabel}
              </span>
            </div>
          </div>

          {/* Search & Budget Controls */}
          <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:items-center">
            <div className="relative flex-1">
              <Search
                className="pointer-events-none absolute top-1/2 left-4 h-4 w-4 -translate-y-1/2 text-[var(--ink-muted)]"
                aria-hidden="true"
              />
              <input
                type="search"
                name="menuSearch"
                autoComplete="off"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search chai, Maggie, paneer pizza, fries, mojito…"
                aria-label="Search menu items"
                className="min-h-[46px] w-full rounded-full border border-[var(--border-warm-strong)] bg-[var(--bg-paper)] pr-10 pl-11 text-sm text-[var(--ink-primary)] placeholder:text-[var(--ink-muted)]"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="pressable absolute top-1/2 right-3 inline-flex h-7 w-7 -translate-y-1/2 items-center justify-center rounded-full text-[var(--ink-muted)] hover:bg-[var(--bg-paper-elevated)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by price">
              {(
                [
                  { id: 'all', label: 'All Prices' },
                  { id: 'under-50', label: '₹50 & Under' },
                  { id: 'under-100', label: '₹100 & Under' },
                ] as const
              ).map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setBudget(opt.id)}
                  className={`pressable min-h-[44px] rounded-full border px-4 text-xs font-bold ${
                    budget === opt.id
                      ? 'border-[var(--ink-primary)] bg-[var(--ink-primary)] text-[var(--ink-on-dark)]'
                      : 'border-[var(--border-warm)] bg-[var(--bg-paper)] text-[var(--ink-primary)]'
                  }`}
                >
                  {opt.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Sticky Category Filter Bar (Instant, zero sluggish stagger) */}
      <div className="sticky top-[68px] z-30 border-b border-[var(--border-warm)] bg-[var(--bg-paper)] py-3">
        <div className="no-scrollbar mx-auto flex max-w-7xl items-center gap-1.5 overflow-x-auto px-4 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => setSelectedCategory('all')}
            className={`pressable relative min-h-[40px] shrink-0 rounded-full px-4 text-xs font-bold ${
              selectedCategory === 'all'
                ? 'text-[var(--ink-on-crimson)]'
                : 'text-[var(--ink-primary)] hover:bg-[var(--bg-paper-elevated)]'
            }`}
          >
            {selectedCategory === 'all' && (
              <motion.span
                layoutId="menu-cat-pill"
                transition={{
                  duration: reduceMotion ? 0 : 0.18,
                  ease: [0.23, 1, 0.32, 1],
                }}
                className="absolute inset-0 rounded-full bg-[var(--brand-crimson)]"
              />
            )}
            <span className="relative z-10">All ({MENU_ITEMS.length})</span>
          </button>

          {MENU_CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`pressable relative min-h-[40px] shrink-0 rounded-full px-4 text-xs font-bold ${
                  active
                    ? 'text-[var(--ink-on-crimson)]'
                    : 'text-[var(--ink-primary)] hover:bg-[var(--bg-paper-elevated)]'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="menu-cat-pill"
                    transition={{
                      duration: reduceMotion ? 0 : 0.18,
                      ease: [0.23, 1, 0.32, 1],
                    }}
                    className="absolute inset-0 rounded-full bg-[var(--brand-crimson)]"
                  />
                )}
                <span className="relative z-10">{cat.shortLabel}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 pt-8 sm:px-6 lg:px-8">
        {/* Curated Squad Combos (shown when viewing full menu) */}
        {selectedCategory === 'all' && !searchQuery && budget === 'all' && (
          <section className="mb-12">
            <div className="flex flex-wrap items-baseline justify-between gap-2">
              <h2 className="font-display text-2xl font-extrabold text-[var(--ink-primary)]">
                Quick Squad Combos
              </h2>
              <p className="text-xs font-medium text-[var(--ink-muted)]">
                Exact menu prices bundled for 1-tap ordering
              </p>
            </div>

            <div className="mt-4 grid gap-4 md:grid-cols-3">
              {MOOD_COMBOS.map((combo) => (
                <article
                  key={combo.id}
                  className="flex flex-col justify-between rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-espresso)] p-5 text-[var(--ink-on-dark)]"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <h3 className="font-display text-lg font-bold text-[var(--brand-gold)]">
                        {combo.name}
                      </h3>
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/10 px-2.5 py-0.5 text-xs font-semibold text-[var(--ink-on-dark)]">
                        <Users className="h-3 w-3" aria-hidden="true" />
                        {combo.serves}
                      </span>
                    </div>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--ink-on-dark-muted)]">
                      {combo.vibeNote}
                    </p>
                  </div>

                  <div className="mt-5 flex items-center justify-between border-t border-[var(--border-dark)] pt-4">
                    <span className="tabular-nums font-display text-2xl font-extrabold text-[var(--ink-on-dark)]">
                      ₹{combo.totalPrice}
                    </span>
                    <button
                      type="button"
                      onClick={() => addCombo(combo)}
                      className="pressable inline-flex min-h-[40px] items-center gap-1.5 rounded-full bg-[var(--brand-crimson)] px-4 text-xs font-bold text-[var(--ink-on-crimson)] hover:bg-[var(--brand-crimson-deep)]"
                    >
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add Combo
                    </button>
                  </div>
                </article>
              ))}
            </div>
          </section>
        )}

        {/* Categorized Menu Sections */}
        {groupedCategories.length === 0 ? (
          <div className="rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-paper-card)] p-10 text-center">
            <h2 className="font-display text-2xl font-bold text-[var(--ink-primary)]">
              No dishes match that filter
            </h2>
            <p className="mt-2 text-sm text-[var(--ink-muted)]">
              Try clearing your search or switching back to all prices to see
              all 32 freshly made items.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearchQuery('');
                setBudget('all');
                setSelectedCategory('all');
              }}
              className="pressable mt-5 inline-flex min-h-[44px] items-center rounded-full bg-[var(--brand-crimson)] px-6 text-sm font-bold text-[var(--ink-on-crimson)]"
            >
              Reset Menu Filters
            </button>
          </div>
        ) : (
          <div className="space-y-10">
            {groupedCategories.map(({ category, items }) => (
              <section
                key={category.id}
                aria-labelledby={`cat-${category.id}`}
                className="menu-cat-card rounded-2xl border border-[var(--border-warm)] bg-[var(--bg-paper-card)] p-5 sm:p-7"
              >
                <div className="flex flex-col justify-between gap-1 border-b border-[var(--border-warm-strong)] pb-4 sm:flex-row sm:items-baseline">
                  <h2
                    id={`cat-${category.id}`}
                    className="scroll-mt-36 font-display text-2xl font-extrabold text-[var(--brand-crimson)] sm:text-3xl"
                  >
                    {category.label}
                  </h2>
                  <p className="text-sm text-[var(--ink-muted)]">
                    {category.tagline}
                  </p>
                </div>

                <div className="divide-y divide-[var(--border-warm)]">
                  {items.map((item) => renderDishRow(item))}
                </div>
              </section>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
