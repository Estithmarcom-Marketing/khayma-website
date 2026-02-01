import { AxiosInstance } from "axios";
import { CartItemType } from "../types/cart";

export async function getCartItems(
  axiosInstance: AxiosInstance,
): Promise<CartItemType[]> {
  const res = await axiosInstance.get("/cart");
  return res.data.data.cart_items;
}