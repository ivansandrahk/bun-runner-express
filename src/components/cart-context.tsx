import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import type { ReactNode } from "react";

import type { CartLine } from "@/lib/cart";
import { findMenuItem } from "@/lib/menu";

const STORAGE_KEY = "brasa-cart-v1";

type Quantities = Record<string, number>;

interface CartContextValue {
  lines: CartLine[];
  quantityOf: (id: string) => number;
  add: (id: string) => void;
  decrement: (id: string) => void;
  remove: (id: string) => void;
  clear: () => void;
  isOpen: boolean;
  setOpen: (open: boolean) => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStored(): Quantities {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return {};
    const parsed: unknown = JSON.parse(raw);
    if (typeof parsed !== "object" || parsed === null) return {};
    const result: Quantities = {};
    for (const [id, qty] of Object.entries(parsed)) {
      if (typeof qty === "number" && qty > 0 && findMenuItem(id)) result[id] = Math.floor(qty);
    }
    return result;
  } catch {
    return {};
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [quantities, setQuantities] = useState<Quantities>({});
  const [loaded, setLoaded] = useState(false);
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    setQuantities(readStored());
    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(quantities));
    } catch {
      // Sem armazenamento disponível: a sacola vale só para esta visita.
    }
  }, [quantities, loaded]);

  const change = useCallback((id: string, delta: number) => {
    setQuantities((prev) => {
      const next = { ...prev };
      const qty = (prev[id] ?? 0) + delta;
      if (qty <= 0) delete next[id];
      else next[id] = qty;
      return next;
    });
  }, []);

  const value = useMemo<CartContextValue>(() => {
    const lines: CartLine[] = [];
    for (const [id, quantity] of Object.entries(quantities)) {
      const item = findMenuItem(id);
      if (item) lines.push({ id, name: item.name, priceCents: item.priceCents, quantity });
    }
    return {
      lines,
      quantityOf: (id) => quantities[id] ?? 0,
      add: (id) => change(id, 1),
      decrement: (id) => change(id, -1),
      remove: (id) => change(id, -Infinity),
      clear: () => setQuantities({}),
      isOpen,
      setOpen,
    };
  }, [quantities, change, isOpen]);

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error("useCart precisa estar dentro de CartProvider");
  return ctx;
}
