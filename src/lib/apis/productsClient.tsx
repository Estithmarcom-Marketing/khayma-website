import { AxiosInstance } from "axios"
import { ProductRes, ProductType } from "../types/product"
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
  const res = await axiosInstance.get(`/products/${id}/variations`)
  return res.data.data.variations
}

export async function getSingleProductClient(
  axiosInstance: AxiosInstance,
  slug: string,
): Promise<ProductType> {
  const res = await axiosInstance.get(`/products/${slug}`)
  return res.data.data.product
}

export async function getRelatedProducts(
  axiosInstance: AxiosInstance,
  id: number,
): Promise<ProductType[]> {
  const res = await axiosInstance.get(`/products/${id}/related`)
  return res.data.data.products
}

export async function getRecentProductsClient(
  axiosInstance: AxiosInstance
): Promise<ProductType[]> {
  const res = await axiosInstance.get(`/home/products/latest`)
  return res.data.data.products
}

export async function getFeaturedProductsClient(
  axiosInstance: AxiosInstance
): Promise<ProductType[]> {
  const res = await axiosInstance.get(`/home/products/common`)
  return res.data.data.products
}

export async function getSuggestedProductsClient(
  axiosInstance: AxiosInstance
): Promise<ProductType[]> {
  const res = await axiosInstance.get(`/home/products/suggested`)
  return res.data.data.products
}

export async function getMostOrderedProductsClient(
  axiosInstance: AxiosInstance
): Promise<ProductType[]> {
  const res = await axiosInstance.get(`/home/products/most-orderd`)
  return res.data.data.products
}

