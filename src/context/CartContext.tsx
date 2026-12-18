import { createContext, useCallback, useContext, useMemo, useState, type ReactNode } from "react";
import type { MenuItem } from "../data/menu";

export interface CartLine {
  item: MenuItem;
  qty: number;
}

interface CartCtx {
  lines: CartLine[];
  count: number;
  total: number;
  isOpen: boolean;
  setOpen: (v: boolean) => void;
  add: (item: MenuItem) => void;
  remove: (id: string) => void;
  setQty: (id: string, qty: number) => void;
  clear: () => void;
  lastAdded: string | null;
}

const Ctx = createContext<CartCtx | null>(null);

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [isOpen, setOpen] = useState(false);
  const [lastAdded, setLastAdded] = useState<string | null>(null);

  const add = useCallback((item: MenuItem) => {
    setLines((prev) => {
      const found = prev.find((l) => l.item.id === item.id);
      if (found) return prev.map((l) => (l.item.id === item.id ? { ...l, qty: l.qty + 1 } : l));
      return [...prev, { item, qty: 1 }];
    });
    setLastAdded(item.id);
    window.setTimeout(() => setLastAdded(null), 1200);
  }, []);

  const remove = useCallback((id: string) => setLines((p) => p.filter((l) => l.item.id !== id)), []);

  const setQty = useCallback((id: string, qty: number) => {
    setLines((p) =>
      qty <= 0 ? p.filter((l) => l.item.id !== id) : p.map((l) => (l.item.id === id ? { ...l, qty } : l))
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const { count, total } = useMemo(() => {
    let c = 0, t = 0;
    for (const l of lines) { c += l.qty; t += l.qty * l.item.price; }
    return { count: c, total: t };
  }, [lines]);

  const value = useMemo(
    () => ({ lines, count, total, isOpen, setOpen, add, remove, setQty, clear, lastAdded }),
    [lines, count, total, isOpen, add, remove, setQty, clear, lastAdded]
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}

export function useCart() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useCart must be used inside CartProvider");
  return ctx;
}
