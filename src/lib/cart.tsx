"use client";

import { createContext, useContext, useEffect, useState } from "react";
import { getProduct, type Size } from "@/lib/products";

export type CartItem = { id: string; size: Size; qty: number };

type CartContextValue = {
  items: CartItem[];
  add: (id: string, size: Size) => void;
  remove: (id: string, size: Size) => void;
  setQty: (id: string, size: Size, qty: number) => void;
  clear: () => void;
  count: number;
  total: number;
};

const CartContext = createContext<CartContextValue | null>(null);
const STORAGE_KEY = "hagers-cart";

export function CartProvider({ children }: { children: React.ReactNode }) {
  // null until hydrated from localStorage, so the save effect never wipes a stored cart
  const [stored, setStored] = useState<CartItem[] | null>(null);
  const items = stored ?? [];

  useEffect(() => {
    try {
      setStored(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "[]"));
    } catch {
      setStored([]);
    }
  }, []);

  useEffect(() => {
    if (stored) localStorage.setItem(STORAGE_KEY, JSON.stringify(stored));
  }, [stored]);

  const add = (id: string, size: Size) =>
    setStored((prev) => {
      const next = [...(prev ?? [])];
      const hit = next.find((i) => i.id === id && i.size === size);
      if (hit) hit.qty += 1;
      else next.push({ id, size, qty: 1 });
      return next;
    });

  const remove = (id: string, size: Size) =>
    setStored((prev) => (prev ?? []).filter((i) => !(i.id === id && i.size === size)));

  const setQty = (id: string, size: Size, qty: number) =>
    setStored((prev) =>
      qty < 1
        ? (prev ?? []).filter((i) => !(i.id === id && i.size === size))
        : (prev ?? []).map((i) => (i.id === id && i.size === size ? { ...i, qty } : i))
    );

  const clear = () => setStored([]);

  const count = items.reduce((n, i) => n + i.qty, 0);
  const total = items.reduce((n, i) => n + (getProduct(i.id)?.price ?? 0) * i.qty, 0);

  return (
    <CartContext.Provider value={{ items, add, remove, setQty, clear, count, total }}>
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart must be used inside <CartProvider>");
  return ctx;
}
