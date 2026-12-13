

"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { Product } from "./types";

export type CartLine = { code: string; slug: string; name: string; image: string; price: number; size: string; qty: number };

type Ctx = {
  lines: CartLine[];
  wishlist: string[];
  count: number;
  subtotal: number;
  add: (p: Product, size: string, qty?: number) => void;
  setQty: (slug: string, size: string, qty: number) => void;
  remove: (slug: string, size: string) => void;
  clear: () => void;
  toggleWish: (slug: string) => void;
  ready: boolean;
};

const CartCtx = createContext<Ctx | null>(null);
const KEY = "pg-cart-v1";
const WKEY = "pg-wish-v1";

export function CartProvider({ children }: { children: React.ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [wishlist, setWishlist] = useState<string[]>([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    try {
      setLines(JSON.parse(localStorage.getItem(KEY) ?? "[]"));
      setWishlist(JSON.parse(localStorage.getItem(WKEY) ?? "[]"));
    } catch {}
    setReady(true);
  }, []);

  useEffect(() => {
    if (!ready) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(lines));
      localStorage.setItem(WKEY, JSON.stringify(wishlist));
    } catch {}
  }, [lines, wishlist, ready]);

  const add = useCallback((p: Product, size: string, qty = 1) => {
    setLines((prev) => {
      const i = prev.findIndex((l) => l.slug === p.slug && l.size === size);
      if (i >= 0) return prev.map((l, n) => (n === i ? { ...l, qty: Math.min(20, l.qty + qty) } : l));
      return [...prev, { code: p.code, slug: p.slug, name: p.name, image: p.image, price: p.price, size, qty }];
    });
  }, []);
  const setQty = useCallback((slug: string, size: string, qty: number) =>
    setLines((prev) => prev.map((l) => (l.slug === slug && l.size === size ? { ...l, qty: Math.max(1, Math.min(20, qty)) } : l))), []);
  const remove = useCallback((slug: string, size: string) => setLines((prev) => prev.filter((l) => !(l.slug === slug && l.size === size))), []);
  const clear = useCallback(() => setLines([]), []);
  const toggleWish = useCallback((slug: string) => setWishlist((w) => (w.includes(slug) ? w.filter((s) => s !== slug) : [...w, slug])), []);

  const value = useMemo<Ctx>(() => ({
    lines, wishlist, ready, add, setQty, remove, clear, toggleWish,
    count: lines.reduce((s, l) => s + l.qty, 0),
    subtotal: lines.reduce((s, l) => s + l.price * l.qty, 0),
  }), [lines, wishlist, ready, add, setQty, remove, clear, toggleWish]);

  return <CartCtx.Provider value={value}>{children}</CartCtx.Provider>;
}

export function useCart() {
  const c = useContext(CartCtx);
  if (!c) throw new Error("useCart must be used inside <CartProvider>");
  return c;
}