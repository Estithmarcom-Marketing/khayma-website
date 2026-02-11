import { AxiosInstance } from "axios";
import { OrderItemType, OrderRes } from "../types/order";
import { ReceiptType } from "../types/receipt";

export async function getOrders(
  axiosInstance: AxiosInstance,
  filter: string,
  sortBy?: string
): Promise<OrderRes> {
  const params = new URLSearchParams();

  if (filter) {
    params.set("status", filter);
  }

  if (sortBy === "oldest") {
    params.set("sort_by", "created_at");
    params.set("order_by", "asc");
  }

  const queryString = params.toString();
  const res = await axiosInstance.get(
    `/orders/filter${queryString ? `?${queryString}` : ""}`
  );

  return res.data.data;
}

export async function getSingleOrder(
  axiosInstance: AxiosInstance,
  id: string,
): Promise<OrderItemType> {
  const res = await axiosInstance.get(`/orders/${id}`)
  return res.data.data.order
}

export async function getReceipt(
  axiosInstance: AxiosInstance,
  id: string,
): Promise<ReceiptType> {
  const res = await axiosInstance.get(`/orders/${id}/receipt`)
  return res.data.data
}

export async function makeReorder(
  axiosInstance: AxiosInstance,
  id: string,
): Promise<void> {
  return await axiosInstance.post(`/orders/${id}/reorder`)
}

export async function cancelOrder(
  axiosInstance: AxiosInstance,
  id: string,
): Promise<void> {
  return await axiosInstance.post(`/orders/${id}/cancel`)
}