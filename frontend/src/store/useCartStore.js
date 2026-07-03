import { create } from "zustand";
import { persist } from "zustand/middleware";

export const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      add(item) {
        const current = get().items;
        const existing = current.find((line) => line._id === item._id);
        const items = existing
          ? current.map((line) => (line._id === item._id ? { ...line, quantity: line.quantity + 1 } : line))
          : [...current, { ...item, quantity: 1 }];
        set({ items });
      },
      update(id, quantity) {
        set({ items: get().items.map((item) => (item._id === id ? { ...item, quantity } : item)).filter((item) => item.quantity > 0) });
      },
      clear() {
        set({ items: [] });
      },
      total() {
        return get().items.reduce((sum, item) => sum + item.price * item.quantity, 0);
      }
    }),
    { name: "foodfleet-cart" }
  )
);
