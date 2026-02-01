import { imagesType } from "@/lib/types/product";
import { ProductVariationType } from "@/lib/types/product-variation";
import { create } from "zustand";
import { persist } from "zustand/middleware";

type CartItem = {
  id: number;
  quantity: number;
  product: {
    name_ar: string;
    name_en: string;
    slug_ar: string;
    slug_en: string;
    images: imagesType[];
  };
  product_variation: ProductVariationType;
};

type CartState = {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: number) => void;
  decrementItem: (id: number) => void;
  clearCart: () => void;
  setCart: (items: CartItem[]) => void;
};

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) => {
        const items = get().items;
        const existing = items.find((i) => i.id === item.id);

        if (existing) {
          set({
            items: items.map((i) =>
              i.id === item.id
                ? { ...i, quantity: i.quantity + (item.quantity ?? 1) }
                : i,
            ),
          });
        } else {
          set({ items: [...items, { ...item, quantity: item.quantity ?? 1 }] });
        }
      },

      decrementItem: (id) => {
        const items = get().items;
        const existing = items.find((i) => i.id === id);
        if (!existing) return;

        if (existing.quantity <= 1) {
          set({ items: items.filter((i) => i.id !== id) });
        } else {
          set({
            items: items.map((i) =>
              i.id === id ? { ...i, quantity: i.quantity - 1 } : i,
            ),
          });
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter((i) => i.id !== id) });
      },

      clearCart: () => set({ items: [] }),

      setCart: (items) => set({ items }),
    }),
    {
      name: "shopping-cart",
    },
  ),
);
