import { create } from "zustand";
import { persist } from "zustand/middleware";
import type { WeaponId } from "@/data/catalog";

export type CartLine = {
  key: string;
  productId: string;
  size: string;
  qty: number;
};

export type OrderLine = {
  key: string;
  productId: string;
  name: string;
  size: string;
  qty: number;
  price: number;
};

export type Order = {
  id: string;
  lines: OrderLine[];
  total: number;
  buyer: string;
  phone: string;
  city: string;
  comment: string;
};

type ShopState = {
  weapon: WeaponId | null;
  lines: CartLine[];
  order: Order | null;
  hydrated: boolean;
  setWeapon: (weapon: WeaponId) => void;
  add: (productId: string, size: string, qty: number) => void;
  setQty: (key: string, qty: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  placeOrder: (order: Order) => void;
  dismissOrder: () => void;
};

export const useShop = create<ShopState>()(
  persist(
    (set, get) => ({
      weapon: null,
      lines: [],
      order: null,
      hydrated: false,
      setWeapon: (weapon) => set({ weapon }),
      add: (productId, size, qty) => {
        const key = `${productId}::${size}`;
        const addQty = Math.max(1, Math.min(9, qty));
        const lines = get().lines.slice();
        const index = lines.findIndex((line) => line.key === key);
        if (index >= 0) {
          const current = lines[index];
          if (!current) return;
          lines[index] = { ...current, qty: Math.min(9, current.qty + addQty) };
        } else {
          lines.push({ key, productId, size, qty: addQty });
        }
        set({ lines, order: null });
      },
      setQty: (key, qty) =>
        set({
          lines:
            qty <= 0
              ? get().lines.filter((line) => line.key !== key)
              : get().lines.map((line) =>
                  line.key === key ? { ...line, qty: Math.min(9, qty) } : line,
                ),
        }),
      remove: (key) => set({ lines: get().lines.filter((line) => line.key !== key) }),
      clear: () => set({ lines: [] }),
      placeOrder: (order) => set({ lines: [], order }),
      dismissOrder: () => set({ order: null }),
    }),
    {
      name: "garda-shop-v1",
      skipHydration: true,
      partialize: (state) => ({
        weapon: state.weapon,
        lines: state.lines,
        order: state.order,
      }),
    },
  ),
);
