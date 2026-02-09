import { AxiosInstance } from "axios"
import { OrderRes } from "../types/order"

export async function getOrders(
  axiosInstance: AxiosInstance,
  filter: any
): Promise<OrderRes> {
  const res = await axiosInstance.get(`/orders/filter${filter ? `?status=${filter}` : ""}`)
  return res.data.data
}