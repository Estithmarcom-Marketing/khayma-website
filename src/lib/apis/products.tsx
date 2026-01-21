import { fetcher } from "../fetch-server"

export async function getRecentProducts() {
  const res = await fetcher<any>("/home/latest-products", {
    revalidate: 60,
    tags: ["recent-products"],
  })
  return res.data.products
}

export async function getFeaturedProducts() {
  const res = await fetcher<any>("/home/common-products", {
    revalidate: 60,
    tags: ["featured-products"],
  })
  return res.data.products
}

export async function getMostOrderedProducts() {
  const res = await fetcher<any>("/home/most-ordered-products", {
    revalidate: 60,
    tags: ["mostOrdered-products"],
  })
  return res.data.products
}
