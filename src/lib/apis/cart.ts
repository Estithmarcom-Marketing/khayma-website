import { AxiosInstance } from "axios";
import { CartItemType } from "../types/cart";

export async function getCartItems(
  axiosInstance: AxiosInstance,
): Promise<CartItemType[]> {
  const res = await axiosInstance.get("/cart");
  return res.data.data.cart_items;
}

export async function deleteCartItem(
  axiosInstance: AxiosInstance,
  id: number
): Promise<void> {
  return await axiosInstance.delete(`/cart/${id}`);
}