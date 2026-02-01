import { fetcher } from "../fetch-server"
import { ProductRes, ProductType } from "../types/product"

export async function getFilteredProductsServer(filterParams: string | null): Promise<ProductRes> {
  const res = await fetcher<any>(`/products${filterParams ? filterParams : ""}`, {
    revalidate: 60,
    tags: ["products", filterParams ? filterParams : ""],
  })
  return res.data
}

export async function getSingleProduct(slug: string): Promise<ProductType | null> {
  try {
    const res = await fetcher<any>(`/products/${slug}`, {
      next: {
        revalidate: 60,
        tags: ["product", slug],
      }
    })
    return res.data?.product || null
  } catch (error) {
    return null
  }
}

export async function getRecentProducts(): Promise<ProductType[]> {
  const res = await fetcher<any>("/home/products/latest", {
    revalidate: 60,
    tags: ["recent-products"],
  })
  return res.data.products
}

export async function getFeaturedProducts(): Promise<ProductType[]> {
  const res = await fetcher<any>("/home/products/common", {
    revalidate: 60,
    tags: ["featured-products"],
  })
  return res.data.products
}

export async function getMostOrderedProducts(): Promise<ProductType[]> {
  const res = await fetcher<any>("/home/products/most-orderd", {
    revalidate: 60,
    tags: ["mostOrdered-products"],
  })
  return res.data.products
}
