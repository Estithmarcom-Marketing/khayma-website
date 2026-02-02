import { AxiosInstance } from "axios";
import { CartItemType } from "../types/cart";

export async function getCartItems(
  axiosInstance: AxiosInstance,
): Promise<CartItemType[]> {
  const res = await axiosInstance.get("/cart");
  return res.data.data.cart_items;
}

export async function addCartItem(
  axiosInstance: AxiosInstance,
  values: Record<number, number>
): Promise<void> {
  return await axiosInstance.post(`/cart`, values);
}

export async function updateCartItem(
  axiosInstance: AxiosInstance,
  id: number,
  values: {quantity: number}
): Promise<void> {
  return await axiosInstance.patch(`/cart/${id}`, values);
}

export async function deleteCartItem(
  axiosInstance: AxiosInstance,
  id: number
): Promise<void> {
  return await axiosInstance.delete(`/cart/${id}`);
}