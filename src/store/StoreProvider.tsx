"use client";

import {
  createContext,
  useCallback,
  useContext,
  useMemo,
  useReducer,
  useState,
  type ReactNode,
} from "react";
import type { CartItem, DrawerKind } from "@/types";

type Action =
  | { type: "add"; item: Omit<CartItem, "qty"> }
  | { type: "remove"; id: string }
  | { type: "qty"; id: string; delta: 1 | -1 }
  | { type: "clear" };

function reducer(state: CartItem[], action: Action): CartItem[] {
  switch (action.type) {
    case "add": {
      const existing = state.find((i) => i.id === action.item.id);
      if (existing) return state.map((i) => (i.id === existing.id ? { ...i, qty: i.qty + 1 } : i));
      return [...state, { ...action.item, qty: 1 }];
    }
    case "remove":
      return state.filter((i) => i.id !== action.id);
    case "qty":
      return state
        .map((i) => (i.id === action.id ? { ...i, qty: i.qty + action.delta } : i))
        .filter((i) => i.qty > 0);
    case "clear":
      return [];
  }
}

interface StoreValue {
  items: CartItem[];
  count: number;
  subtotal: number;
  drawer: DrawerKind;
  openDrawer: (kind: Exclude<DrawerKind, null>) => void;
  closeDrawer: () => void;
  addItem: (item: Omit<CartItem, "qty">, openBag?: boolean) => void;
  removeItem: (id: string) => void;
  changeQty: (id: string, delta: 1 | -1) => void;
  clearCart: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function StoreProvider({ children }: { children: ReactNode }) {
  const [items, dispatch] = useReducer(reducer, []);
  const [drawer, setDrawer] = useState<DrawerKind>(null);

  const openDrawer = useCallback((kind: Exclude<DrawerKind, null>) => setDrawer(kind), []);
  const closeDrawer = useCallback(() => setDrawer(null), []);

  const value = useMemo<StoreValue>(
    () => ({
      items,
      count: items.reduce((n, i) => n + i.qty, 0),
      subtotal: items.reduce((n, i) => n + i.qty * i.price, 0),
      drawer,
      openDrawer,
      closeDrawer,
      addItem: (item, openBag = true) => {
        dispatch({ type: "add", item });
        if (openBag) setDrawer("bag");
      },
      removeItem: (id) => dispatch({ type: "remove", id }),
      changeQty: (id, delta) => dispatch({ type: "qty", id, delta }),
      clearCart: () => dispatch({ type: "clear" }),
    }),
    [items, drawer, openDrawer, closeDrawer],
  );

  return <StoreContext.Provider value={value}>{children}</StoreContext.Provider>;
}

export function useStore(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("useStore must be used within <StoreProvider>");
  return ctx;
}
