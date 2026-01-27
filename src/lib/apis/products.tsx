import { fetcher } from "../fetch-server"
import { ProductType } from "../types/product"

export async function getFilteredProductsServer(filterParams: string): Promise<ProductType[]> {
  const res = await fetcher<any>(`/products${filterParams}`, {
    revalidate: 60,
    tags: ["products", filterParams],
  })
  return res.data.products
}

export async function getSingleProduct(id: number): Promise<ProductType> {
  const res = await fetcher<any>(`/products/${id}`, {
    revalidate: 60,
    tags: ["product", id.toString()],
  })
  return res.data.product
}

export async function getRecentProducts(): Promise<ProductType[]> {
  const res = await fetcher<any>("/home/latest-products", {
    revalidate: 60,
    tags: ["recent-products"],
  })
  return res.data.products
}

export async function getFeaturedProducts(): Promise<ProductType[]> {
  const res = await fetcher<any>("/home/common-products", {
    revalidate: 60,
    tags: ["featured-products"],
  })
  return res.data.products
}

export async function getMostOrderedProducts(): Promise<ProductType[]> {
  const res = await fetcher<any>("/home/most-ordered-products", {
    revalidate: 60,
    tags: ["mostOrdered-products"],
  })
  return res.data.products
}
