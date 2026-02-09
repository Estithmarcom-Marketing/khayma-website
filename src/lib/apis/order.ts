import { AxiosInstance } from "axios"
import { OrderRes } from "../types/order"

export async function getOrders(
  axiosInstance: AxiosInstance,
): Promise<OrderRes> {
  const res = await axiosInstance.get(`/orders`)
  return res.data.data
}