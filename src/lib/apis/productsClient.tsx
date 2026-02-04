import { AxiosInstance } from "axios"
import { ProductRes, ProductType } from "../types/product"
import { fetcherClient } from "@/lib/fetch-client"
import { ProductVariationType } from "../types/product-variation"

export async function getFilteredProductsClient(
  axiosInstance: AxiosInstance,
  filterParams: string | null,
): Promise<ProductRes> {
  const res = await axiosInstance.get(`/products${filterParams ? filterParams : ""}`)
  return res.data.data
}

export async function getProductVariation(
  axiosInstance: AxiosInstance,
  id: number,
): Promise<ProductVariationType[]> {
  const res = await axiosInstance.get(`/products/variations/${id}`)
  return res.data.data.variations
}

export async function getRelatedProducts(
  axiosInstance: AxiosInstance,
  id: number,
): Promise<ProductType[]> {
  const res = await axiosInstance.get(`/products/related/${id}`)
  return res.data.data.products
}
