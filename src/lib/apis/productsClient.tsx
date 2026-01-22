import { ProductType } from "../types/product"

export async function getFilteredProductsClient(filterParams: string): Promise<ProductType[]> {
  const { fetcherClient } = await import("@/lib/fetch-client")
  
  const res = await fetcherClient<any>(`/products${filterParams}`)
  return res.data.products
}