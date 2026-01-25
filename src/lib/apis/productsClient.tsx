import { AxiosInstance } from "axios"
import { ProductType } from "../types/product"
import { fetcherClient } from "@/lib/fetch-client"

export async function getFilteredProductsClient(
  axiosInstance: AxiosInstance,
  filterParams: string,
): Promise<ProductType[]> {
  const res = await axiosInstance.get(`/products${filterParams}`)
  return res.data.data.products
}

export async function getUser() {
  const res = await fetcherClient<any>(`/profile`)
  return res
}
