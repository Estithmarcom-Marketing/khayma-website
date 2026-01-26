import { create } from "zustand"
import { persist } from "zustand/middleware"

type CartItem = {
  id: string
  quantity: number
}

type CartState = {
  items: CartItem[]
  addItem: (id: string, qty?: number) => void
  removeItem: (id: string) => void
  clearCart: () => void
  setCart: (items: CartItem[]) => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (id, qty = 1) => {
        const items = get().items
        const existing = items.find(i => i.id === id)

        if (existing) {
          set({
            items: items.map(i =>
              i.id === id
                ? { ...i, quantity: i.quantity + qty }
                : i
            ),
          })
        } else {
          set({ items: [...items, { id, quantity: qty }] })
        }
      },

      removeItem: (id) => {
        set({ items: get().items.filter(i => i.id !== id) })
      },

      clearCart: () => set({ items: [] }),

      setCart: (items) => set({ items }),
    }),
    {
      name: "shopping-cart",
    }
  )
)
