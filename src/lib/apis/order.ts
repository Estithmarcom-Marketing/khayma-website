import { AxiosInstance } from "axios";
import { OrderRes } from "../types/order";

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