"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from "react";
import { getProductById, type Product } from "@/data/catalog";
import type { StoredOrder } from "@/lib/server-orders";
import {
  ConfirmationCard,
  FlyToCartLayer,
  ToastStack,
  type ConfirmationCardData,
  type FlyToken,
  type ToastItem,
} from "@/components/motion/commerce";

const STORAGE_CART = "little-nest-cart-v1";
const STORAGE_WISHLIST = "little-nest-wishlist-v1";
const STORAGE_ORDERS = "little-nest-orders-v1";
const STORAGE_RECENT = "little-nest-recent-v1";

export interface CartEntry {
  productId: string;
  quantity: number;
}

export interface HydratedCartItem {
  product: Product;
  quantity: number;
  lineTotal: number;
}

interface ShopContextValue {
  hydrated: boolean;
  cart: CartEntry[];
  cartItems: HydratedCartItem[];
  cartCount: number;
  cartSubtotal: number;
  basketBounceKey: number;
  wishlist: string[];
  wishlistProducts: Product[];
  recentlyViewedProducts: Product[];
  orders: StoredOrder[];
  cartOpen: boolean;
  isOffline: boolean;
  cartTriggerRef: React.RefObject<HTMLButtonElement | null>;
  setCartOpen: (open: boolean) => void;
  addToCart: (product: Product, originEl?: HTMLElement | null) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  removeFromCart: (productId: string) => void;
  clearCart: (withUndo?: boolean) => void;
  toggleWishlist: (product: Product) => void;
  isSaved: (productId: string) => boolean;
  recordViewed: (productId: string) => void;
  saveOrder: (order: StoredOrder) => void;
  getLocalOrder: (orderId: string, phone?: string) => StoredOrder | null;
  pushToast: (toast: Omit<ToastItem, "id">) => void;
}

const ShopContext = createContext<ShopContextValue | null>(null);

function safeReadJson<T>(key: string, fallback: T): T {
  try {
    const raw = window.localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export function ShopProvider({ children }: { children: ReactNode }) {
  const [hydrated, setHydrated] = useState(false);
  const [cart, setCart] = useState<CartEntry[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [recentIds, setRecentIds] = useState<string[]>([]);
  const [orders, setOrders] = useState<StoredOrder[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [basketBounceKey, setBasketBounceKey] = useState(0);
  const [toasts, setToasts] = useState<ToastItem[]>([]);
  const [flyToken, setFlyToken] = useState<FlyToken | null>(null);
  const [confirmation, setConfirmation] = useState<ConfirmationCardData | null>(null);
  const [isOffline, setIsOffline] = useState(false);
  const cartTriggerRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    const savedCart = safeReadJson<CartEntry[]>(STORAGE_CART, []);
    const savedWish = safeReadJson<string[]>(STORAGE_WISHLIST, []);
    const savedRecent = safeReadJson<string[]>(STORAGE_RECENT, []);
    const savedOrders = safeReadJson<StoredOrder[]>(STORAGE_ORDERS, []);
    const id = requestAnimationFrame(() => {
      const nextCart = Array.isArray(savedCart)
        ? savedCart.filter(
            (c) =>
              typeof c?.productId === "string" &&
              typeof c?.quantity === "number" &&
              c.quantity > 0 &&
              Boolean(getProductById(c.productId)),
          )
        : [];
      if (nextCart.length > 0) setCart(nextCart);
      if (Array.isArray(savedWish) && savedWish.length > 0) setWishlist(savedWish);
      if (Array.isArray(savedRecent) && savedRecent.length > 0) setRecentIds(savedRecent);
      if (Array.isArray(savedOrders) && savedOrders.length > 0) setOrders(savedOrders);
      if (!navigator.onLine) setIsOffline(true);
      setHydrated(true);
    });
    const onOnline = () => setIsOffline(false);
    const onOffline = () => setIsOffline(true);
    window.addEventListener("online", onOnline);
    window.addEventListener("offline", onOffline);
    return () => {
      cancelAnimationFrame(id);
      window.removeEventListener("online", onOnline);
      window.removeEventListener("offline", onOffline);
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_CART, JSON.stringify(cart));
    } catch {
      // Ignore storage errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_WISHLIST, JSON.stringify(wishlist));
    } catch {
      // Ignore storage errors
    }
  }, [wishlist, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_RECENT, JSON.stringify(recentIds));
    } catch {
      // Ignore storage errors
    }
  }, [recentIds, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      window.localStorage.setItem(STORAGE_ORDERS, JSON.stringify(orders));
    } catch {
      // Ignore storage errors
    }
  }, [orders, hydrated]);

  const dismissToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  const pushToast = useCallback((toast: Omit<ToastItem, "id">) => {
    const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
    // Keep one clean notice at a time so actions swap smoothly with zero pile-up.
    setToasts([{ ...toast, id }]);
  }, []);

  const addToCart = useCallback(
    (product: Product, originEl?: HTMLElement | null) => {
      setCart((prev) => {
        const existing = prev.find((item) => item.productId === product.id);
        if (existing) {
          return prev.map((item) =>
            item.productId === product.id
              ? { ...item, quantity: Math.min(20, item.quantity + 1) }
              : item,
          );
        }
        return [...prev, { productId: product.id, quantity: 1 }];
      });

      if (originEl && cartTriggerRef.current) {
        const from = originEl.getBoundingClientRect();
        const to = cartTriggerRef.current.getBoundingClientRect();
        if (to.width > 0 && to.height > 0) {
          setFlyToken({
            id: `${Date.now()}`,
            startX: from.left + from.width / 2,
            startY: from.top + from.height / 2,
            targetX: to.left + to.width / 2,
            targetY: to.top + to.height / 2,
            label: product.name,
          });
        }
      }

      setBasketBounceKey((k) => k + 1);
      setConfirmation({
        name: product.name,
        price: product.price,
        ageLabel: product.ageLabel,
      });
    },
    [],
  );

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity <= 0) {
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId
          ? { ...item, quantity: Math.min(20, quantity) }
          : item,
      ),
    );
  }, []);

  const removeFromCart = useCallback(
    (productId: string) => {
      const removed = cart.find((item) => item.productId === productId);
      const product = getProductById(productId);
      if (!removed) return;
      setCart((prev) => prev.filter((item) => item.productId !== productId));
      pushToast({
        message: product ? `Removed ${product.name}` : "Removed from cart",
        undoLabel: "Undo",
        onUndo: () => {
          setCart((prev) => {
            if (prev.some((i) => i.productId === removed.productId)) return prev;
            return [...prev, removed];
          });
        },
      });
    },
    [cart, pushToast],
  );

  const clearCart = useCallback(
    (withUndo = true) => {
      const snapshot = cart;
      setCart([]);
      if (withUndo && snapshot.length > 0) {
        pushToast({
          message: "Cart cleared",
          undoLabel: "Undo",
          onUndo: () => setCart(snapshot),
        });
      }
    },
    [cart, pushToast],
  );

  const toggleWishlist = useCallback(
    (product: Product) => {
      const prevSnapshot = wishlist;
      const exists = prevSnapshot.includes(product.id);
      const next = exists
        ? prevSnapshot.filter((id) => id !== product.id)
        : [...prevSnapshot, product.id];

      // Update state cleanly (pure updater, no side effects inside Strict Mode double-invoke)
      setWishlist(next);
      pushToast({
        message: exists ? "Removed from wishlist" : "Saved to wishlist",
        undoLabel: "Undo",
        onUndo: () => setWishlist(prevSnapshot),
      });
    },
    [wishlist, pushToast],
  );

  const isSaved = useCallback(
    (productId: string) => wishlist.includes(productId),
    [wishlist],
  );

  const recordViewed = useCallback((productId: string) => {
    setRecentIds((prev) => {
      const next = [productId, ...prev.filter((id) => id !== productId)].slice(0, 6);
      if (next.length === prev.length && next.every((v, i) => v === prev[i])) {
        return prev;
      }
      return next;
    });
  }, []);

  const saveOrder = useCallback((order: StoredOrder) => {
    setOrders((prev) => [order, ...prev.filter((o) => o.id !== order.id)].slice(0, 20));
  }, []);

  const getLocalOrder = useCallback(
    (orderId: string, phone?: string) => {
      const cleanedId = orderId.trim().toUpperCase();
      const found = orders.find((o) => o.id.toUpperCase() === cleanedId);
      if (!found) return null;
      if (phone) {
        const digits = phone.replace(/\D/g, "").slice(-10);
        if (digits && found.customer.phone !== digits) return null;
      }
      return found;
    },
    [orders],
  );

  const cartItems = useMemo<HydratedCartItem[]>(() => {
    const list: HydratedCartItem[] = [];
    for (const entry of cart) {
      const product = getProductById(entry.productId);
      if (!product) continue;
      list.push({
        product,
        quantity: entry.quantity,
        lineTotal: product.price * entry.quantity,
      });
    }
    return list;
  }, [cart]);

  const cartCount = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.quantity, 0),
    [cartItems],
  );

  const cartSubtotal = useMemo(
    () => cartItems.reduce((sum, item) => sum + item.lineTotal, 0),
    [cartItems],
  );

  const wishlistProducts = useMemo<Product[]>(() => {
    const list: Product[] = [];
    for (const id of wishlist) {
      const p = getProductById(id);
      if (p) list.push(p);
    }
    return list;
  }, [wishlist]);

  const recentlyViewedProducts = useMemo<Product[]>(() => {
    const list: Product[] = [];
    for (const id of recentIds) {
      const p = getProductById(id);
      if (p) list.push(p);
    }
    return list;
  }, [recentIds]);

  const value = useMemo<ShopContextValue>(
    () => ({
      hydrated,
      cart,
      cartItems,
      cartCount,
      cartSubtotal,
      basketBounceKey,
      wishlist,
      wishlistProducts,
      recentlyViewedProducts,
      orders,
      cartOpen,
      isOffline,
      cartTriggerRef,
      setCartOpen,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isSaved,
      recordViewed,
      saveOrder,
      getLocalOrder,
      pushToast,
    }),
    [
      hydrated,
      cart,
      cartItems,
      cartCount,
      cartSubtotal,
      basketBounceKey,
      wishlist,
      wishlistProducts,
      recentlyViewedProducts,
      orders,
      cartOpen,
      isOffline,
      addToCart,
      updateQuantity,
      removeFromCart,
      clearCart,
      toggleWishlist,
      isSaved,
      recordViewed,
      saveOrder,
      getLocalOrder,
      pushToast,
    ],
  );

  return (
    <ShopContext.Provider value={value}>
      {isOffline && (
        <div
          role="status"
          aria-live="polite"
          className="bg-night px-4 py-2 text-center text-ui font-medium text-night-text"
        >
          You appear to be offline. Your saved cart stays on this device.
        </div>
      )}
      {children}
      <FlyToCartLayer token={flyToken} onDone={() => setFlyToken(null)} />
      <ConfirmationCard
        item={confirmation}
        onClose={() => setConfirmation(null)}
        onOpenCart={() => setCartOpen(true)}
      />
      <ToastStack toasts={toasts} onDismiss={dismissToast} />
    </ShopContext.Provider>
  );
}

export function useShop(): ShopContextValue {
  const ctx = useContext(ShopContext);
  if (!ctx) {
    throw new Error("useShop must be used inside ShopProvider");
  }
  return ctx;
}
