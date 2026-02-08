import { fetcher } from "../fetch-server"
import { CartItemType } from "../types/cart"

export async function getCartServer(): Promise<CartItemType[]> {
  const res = await fetcher<any>("/cart")
  return res.data.cart_items
}