import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { CAFE_INFO } from '../data/cafeData';
import { getMenuItemById, MenuItem, MoodCombo } from '../data/menuData';

export type OrderMode = 'dine-in' | 'parcel' | 'delivery';

export interface BagLineItem {
  key: string;
  itemId: string;
  name: string;
  subtitle: string;
  basePrice: number;
  extraCheese: boolean;
  cheeseEligible: boolean;
  quantity: number;
}

interface ToastState {
  id: number;
  message: string;
  showBagAction?: boolean;
}

interface OrderContextValue {
  items: BagLineItem[];
  totalCount: number;
  itemsSubtotal: number;
  parcelFee: number;
  studentSavings: number;
  estimatedTotal: number;
  orderMode: OrderMode;
  studentDiscount: boolean;
  customerName: string;
  deliveryAddress: string;
  orderNotes: string;
  isBagOpen: boolean;
  toast: ToastState | null;
  setOrderMode: (mode: OrderMode) => void;
  setStudentDiscount: (enabled: boolean) => void;
  setCustomerName: (value: string) => void;
  setDeliveryAddress: (value: string) => void;
  setOrderNotes: (value: string) => void;
  openBag: () => void;
  closeBag: () => void;
  addItem: (item: MenuItem, extraCheese?: boolean) => void;
  addCombo: (combo: MoodCombo) => void;
  updateQuantity: (key: string, delta: number) => void;
  toggleExtraCheese: (key: string) => void;
  removeLine: (key: string) => void;
  clearBag: () => void;
  getItemQuantity: (itemId: string, extraCheese?: boolean) => number;
  getItemTotalQuantity: (itemId: string) => number;
  buildWhatsAppUrl: () => string;
  showToast: (message: string, showBagAction?: boolean) => void;
  dismissToast: () => void;
}

const STORAGE_KEY = 'noob_cafe_bag_v1';

const OrderContext = createContext<OrderContextValue | null>(null);

function makeLineKey(itemId: string, extraCheese: boolean): string {
  return `${itemId}::${extraCheese ? 'cheese' : 'std'}`;
}

export const OrderProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [items, setItems] = useState<BagLineItem[]>(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (!saved) return [];
      const parsed = JSON.parse(saved);
      return Array.isArray(parsed) ? parsed : [];
    } catch {
      return [];
    }
  });

  const [orderMode, setOrderMode] = useState<OrderMode>('delivery');
  const [studentDiscount, setStudentDiscount] = useState<boolean>(false);
  const [customerName, setCustomerName] = useState<string>('');
  const [deliveryAddress, setDeliveryAddress] = useState<string>('');
  const [orderNotes, setOrderNotes] = useState<string>('');
  const [isBagOpen, setIsBagOpen] = useState<boolean>(false);
  const [toast, setToast] = useState<ToastState | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch {
      // Ignore storage quota issues in private mode
    }
  }, [items]);

  const dismissToast = useCallback(() => {
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
      toastTimerRef.current = null;
    }
    setToast(null);
  }, []);

  const showToast = useCallback(
    (message: string, showBagAction = true) => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
      setToast({ id: Date.now(), message, showBagAction });
      toastTimerRef.current = window.setTimeout(() => {
        setToast(null);
        toastTimerRef.current = null;
      }, 2800);
    },
    []
  );

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  const openBag = useCallback(() => {
    dismissToast();
    setIsBagOpen(true);
  }, [dismissToast]);
  const closeBag = useCallback(() => setIsBagOpen(false), []);

  const addItem = useCallback(
    (item: MenuItem, extraCheese = false) => {
      const cheeseApplied = Boolean(extraCheese && item.cheeseEligible);
      const key = makeLineKey(item.id, cheeseApplied);

      setItems((prev) => {
        const existing = prev.find((line) => line.key === key);
        if (existing) {
          return prev.map((line) =>
            line.key === key ? { ...line, quantity: line.quantity + 1 } : line
          );
        }
        return [
          ...prev,
          {
            key,
            itemId: item.id,
            name: item.name,
            subtitle: item.subtitle,
            basePrice: item.price,
            extraCheese: cheeseApplied,
            cheeseEligible: Boolean(item.cheeseEligible),
            quantity: 1,
          },
        ];
      });

      showToast(
        `Added ${item.name}${cheeseApplied ? ' (+ Extra Cheese)' : ''}`,
        true
      );
    },
    [showToast]
  );

  const addCombo = useCallback(
    (combo: MoodCombo) => {
      setItems((prev) => {
        const next = [...prev];
        for (const id of combo.itemIds) {
          const menuItem = getMenuItemById(id);
          if (!menuItem) continue;
          const key = makeLineKey(menuItem.id, false);
          const idx = next.findIndex((line) => line.key === key);
          if (idx >= 0) {
            next[idx] = { ...next[idx], quantity: next[idx].quantity + 1 };
          } else {
            next.push({
              key,
              itemId: menuItem.id,
              name: menuItem.name,
              subtitle: menuItem.subtitle,
              basePrice: menuItem.price,
              extraCheese: false,
              cheeseEligible: Boolean(menuItem.cheeseEligible),
              quantity: 1,
            });
          }
        }
        return next;
      });
      showToast(`Added "${combo.name}" combo to bag`, true);
    },
    [showToast]
  );

  const updateQuantity = useCallback((key: string, delta: number) => {
    setItems((prev) =>
      prev
        .map((line) =>
          line.key === key
            ? { ...line, quantity: line.quantity + delta }
            : line
        )
        .filter((line) => line.quantity > 0)
    );
  }, []);

  const toggleExtraCheese = useCallback((key: string) => {
    setItems((prev) => {
      const target = prev.find((line) => line.key === key);
      if (!target || !target.cheeseEligible) return prev;

      const toggledCheese = !target.extraCheese;
      const newKey = makeLineKey(target.itemId, toggledCheese);
      const mergeInto = prev.find((line) => line.key === newKey);

      if (mergeInto) {
        return prev
          .filter((line) => line.key !== key)
          .map((line) =>
            line.key === newKey
              ? { ...line, quantity: line.quantity + target.quantity }
              : line
          );
      }

      return prev.map((line) =>
        line.key === key
          ? { ...line, key: newKey, extraCheese: toggledCheese }
          : line
      );
    });
  }, []);

  const removeLine = useCallback((key: string) => {
    setItems((prev) => prev.filter((line) => line.key !== key));
  }, []);

  const clearBag = useCallback(() => {
    setItems([]);
    showToast('Order bag cleared', false);
  }, [showToast]);

  const getItemQuantity = useCallback(
    (itemId: string, extraCheese = false) => {
      const key = makeLineKey(itemId, extraCheese);
      return items.find((line) => line.key === key)?.quantity ?? 0;
    },
    [items]
  );

  const getItemTotalQuantity = useCallback(
    (itemId: string) =>
      items
        .filter((line) => line.itemId === itemId)
        .reduce((sum, line) => sum + line.quantity, 0),
    [items]
  );

  const totalCount = useMemo(
    () => items.reduce((sum, line) => sum + line.quantity, 0),
    [items]
  );

  const itemsSubtotal = useMemo(
    () =>
      items.reduce((sum, line) => {
        const unit =
          line.basePrice + (line.extraCheese ? CAFE_INFO.extraCheeseCharge : 0);
        return sum + unit * line.quantity;
      }, 0),
    [items]
  );

  const parcelFee = useMemo(() => {
    if (items.length === 0) return 0;
    return orderMode === 'parcel' || orderMode === 'delivery'
      ? CAFE_INFO.parcelCharge
      : 0;
  }, [items.length, orderMode]);

  const studentSavings = useMemo(() => {
    if (!studentDiscount || itemsSubtotal === 0) return 0;
    return Math.round(itemsSubtotal * 0.1);
  }, [studentDiscount, itemsSubtotal]);

  const estimatedTotal = Math.max(
    0,
    itemsSubtotal + parcelFee - studentSavings
  );

  const buildWhatsAppUrl = useCallback(() => {
    const modeLabel =
      orderMode === 'delivery'
        ? 'Home Delivery (Dongargaon)'
        : orderMode === 'parcel'
          ? 'Takeaway / Parcel'
          : 'Dine-In at Cafe';

    const lines = [
      `Hi Noob Cafe! I'd like to place an order:`,
      '',
      ...items.map((line) => {
        const unit =
          line.basePrice + (line.extraCheese ? CAFE_INFO.extraCheeseCharge : 0);
        const cheeseTag = line.extraCheese ? ' (+ Extra Cheese ₹20)' : '';
        return `• ${line.quantity}x ${line.name}${cheeseTag} — ₹${unit * line.quantity}`;
      }),
      '',
      `Order Type: ${modeLabel}`,
      ...(parcelFee > 0 ? [`Parcel Charges: ₹${parcelFee}`] : []),
      ...(studentDiscount
        ? [
            `Student Discount: Claiming 10–15% OFF (will show valid Student ID · Est. savings ~₹${studentSavings})`,
          ]
        : []),
      `Estimated Total: ₹${estimatedTotal}`,
      ...(customerName.trim() ? [`Name: ${customerName.trim()}`] : []),
      ...(orderMode === 'delivery' && deliveryAddress.trim()
        ? [`Delivery Address / Landmark: ${deliveryAddress.trim()}`]
        : []),
      ...(orderNotes.trim() ? [`Note: ${orderNotes.trim()}`] : []),
    ];

    const text = encodeURIComponent(lines.join('\n'));
    return `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${text}`;
  }, [
    customerName,
    deliveryAddress,
    estimatedTotal,
    items,
    orderMode,
    orderNotes,
    parcelFee,
    studentDiscount,
    studentSavings,
  ]);

  const value: OrderContextValue = {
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
    toast,
    setOrderMode,
    setStudentDiscount,
    setCustomerName,
    setDeliveryAddress,
    setOrderNotes,
    openBag,
    closeBag,
    addItem,
    addCombo,
    updateQuantity,
    toggleExtraCheese,
    removeLine,
    clearBag,
    getItemQuantity,
    getItemTotalQuantity,
    buildWhatsAppUrl,
    showToast,
    dismissToast,
  };

  return (
    <OrderContext.Provider value={value}>{children}</OrderContext.Provider>
  );
};

export function useOrder(): OrderContextValue {
  const ctx = useContext(OrderContext);
  if (!ctx) {
    throw new Error('useOrder must be used within OrderProvider');
  }
  return ctx;
}
