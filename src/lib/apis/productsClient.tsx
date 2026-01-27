import { AxiosInstance } from "axios"
import { ProductType } from "../types/product"
import { fetcherClient } from "@/lib/fetch-client"
import { ProductVariationType } from "../types/product-variation"

export async function getFilteredProductsClient(
  axiosInstance: AxiosInstance,
  filterParams: string,
): Promise<ProductType[]> {
  const res = await axiosInstance.get(`/products${filterParams}`)
  return res.data.data.products
}

export async function getProductVariation(
  axiosInstance: AxiosInstance,
  id: number,
): Promise<ProductVariationType[]> {
  const res = await axiosInstance.get(`/products/variations/${id}`)
  return res.data.data.variations
}
