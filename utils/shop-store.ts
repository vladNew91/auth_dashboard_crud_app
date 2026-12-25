"use client";

import { useSyncExternalStore } from "react";

export type CartItem = {
  productId: number;
  quantity: number;
};

export type ShopSnapshot = {
  cart: CartItem[];
  wishlist: number[];
  hydrated: boolean;
};

const CART_KEY = "next_app:cart";
const WISHLIST_KEY = "next_app:wishlist";

const EMPTY_SNAPSHOT: ShopSnapshot = {
  cart: [],
  wishlist: [],
  hydrated: false,
};

const listeners = new Set<() => void>();
let snapshot: ShopSnapshot = EMPTY_SNAPSHOT;

function parseCart(raw: string | null): CartItem[] {
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed
      .filter(
        (item): item is CartItem =>
          typeof item === "object" &&
          item !== null &&
          typeof (item as CartItem).productId === "number" &&
          Number.isInteger((item as CartItem).productId) &&
          (item as CartItem).productId > 0 &&
          typeof (item as CartItem).quantity === "number" &&
          Number.isInteger((item as CartItem).quantity) &&
          (item as CartItem).quantity > 0,
      )
      .map((item) => ({
        productId: item.productId,
        quantity: item.quantity,
      }));
  } catch {
    return [];
  }
}

function parseWishlist(raw: string | null): number[] {
  if (!raw) return [];

  try {
    const parsed: unknown = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];

    return parsed.filter(
      (id): id is number =>
        typeof id === "number" && Number.isInteger(id) && id > 0,
    );
  } catch {
    return [];
  }
}

function readStorage(): { cart: CartItem[]; wishlist: number[] } {
  if (typeof window === "undefined") return { cart: [], wishlist: [] };

  try {
    return {
      cart: parseCart(window.localStorage.getItem(CART_KEY)),
      wishlist: parseWishlist(window.localStorage.getItem(WISHLIST_KEY)),
    };
  } catch {
    return { cart: [], wishlist: [] };
  }
}

function persist(next: ShopSnapshot) {
  if (typeof window === "undefined") return;

  try {
    window.localStorage.setItem(CART_KEY, JSON.stringify(next.cart));
    window.localStorage.setItem(WISHLIST_KEY, JSON.stringify(next.wishlist));
  } catch {
    // Ignore storage errors (private mode, quota exceeded, etc.)
  }
}

function commit(next: Omit<ShopSnapshot, "hydrated">) {
  snapshot = { ...next, hydrated: true };
  persist(snapshot);
  listeners.forEach((listener) => listener());
}

function ensureHydrated() {
  if (snapshot.hydrated) return;
  const stored = readStorage();
  snapshot = { ...stored, hydrated: true };
}

function currentState(): ShopSnapshot {
  ensureHydrated();
  return snapshot;
}

function subscribe(listener: () => void) {
  const wasHydrated = snapshot.hydrated;
  listeners.add(listener);
  ensureHydrated();

  // subscribe runs in an effect, after hydration, so this update is safe.
  if (!wasHydrated) listener();

  const handleStorage = (event: StorageEvent) => {
    if (
      event.key === null ||
      event.key === CART_KEY ||
      event.key === WISHLIST_KEY
    ) {
      snapshot = { ...readStorage(), hydrated: true };
      listener();
    }
  };

  window.addEventListener("storage", handleStorage);
  return () => {
    listeners.delete(listener);
    window.removeEventListener("storage", handleStorage);
  };
}

function getSnapshot(): ShopSnapshot {
  return snapshot;
}

function getServerSnapshot(): ShopSnapshot {
  return EMPTY_SNAPSHOT;
}

export function useShop(): ShopSnapshot {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}

export function addToCart(
  productId: number,
  stock: number,
  quantity = 1,
): "added" | "stock_limit" | "out_of_stock" {
  if (stock <= 0) return "out_of_stock";

  const { cart, wishlist } = currentState();
  const existing = cart.find((item) => item.productId === productId);
  const currentQuantity = existing?.quantity ?? 0;

  if (currentQuantity + quantity > stock) return "stock_limit";

  const nextCart = existing
    ? cart.map((item) =>
        item.productId === productId
          ? { ...item, quantity: item.quantity + quantity }
          : item,
      )
    : [...cart, { productId, quantity }];

  commit({ cart: nextCart, wishlist });
  return "added";
}

export function setCartQuantity(
  productId: number,
  quantity: number,
  stock: number,
) {
  const { cart, wishlist } = currentState();

  const clamped = Math.max(0, Math.min(quantity, Math.max(stock, 0)));
  const nextCart =
    clamped === 0
      ? cart.filter((item) => item.productId !== productId)
      : cart.some((item) => item.productId === productId)
        ? cart.map((item) =>
            item.productId === productId
              ? { ...item, quantity: clamped }
              : item,
          )
        : stock > 0
          ? [...cart, { productId, quantity: clamped }]
          : cart;

  commit({ cart: nextCart, wishlist });
}

export function removeFromCart(productId: number) {
  const { cart, wishlist } = currentState();

  commit({
    cart: cart.filter((item) => item.productId !== productId),
    wishlist,
  });
}

export function clearCart() {
  commit({ cart: [], wishlist: snapshot.wishlist });
}

export function toggleWishlist(productId: number): "added" | "removed" {
  const { cart, wishlist } = currentState();

  const isSaved = wishlist.includes(productId);
  const nextWishlist = isSaved
    ? wishlist.filter((id) => id !== productId)
    : [...wishlist, productId];

  commit({ cart, wishlist: nextWishlist });
  return isSaved ? "removed" : "added";
}
