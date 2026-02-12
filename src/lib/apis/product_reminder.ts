import { AxiosInstance } from "axios"
import { ProductReminderType } from "../types/product_reminder"

export async function getProductReminder(
  axiosInstance: AxiosInstance,
): Promise<ProductReminderType[]> {
  const res = await axiosInstance.get(`/product-reminders`)
  return res.data.data.product_reminders
}

export async function addProductReminder(
  axiosInstance: AxiosInstance,
  id: number,
): Promise<void> {
  return await axiosInstance.post(`/product-reminders/variations/${id}`)
}

export async function removeProductReminder(
  axiosInstance: AxiosInstance,
  id: number,
): Promise<void> {
  return await axiosInstance.delete(`/product-reminders/variations/${id}`)
}