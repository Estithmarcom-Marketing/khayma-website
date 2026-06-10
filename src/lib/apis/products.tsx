import { fetcher } from "../fetch-server";
import { ProductRes, ProductSiteMap, ProductType } from "../types/product";

export async function getFilteredProductsServer(
  filterParams: string | null,
): Promise<ProductRes> {
  const res = await fetcher<any>(
    `/products${filterParams ? filterParams : ""}`);
  return res.data;
}

export async function getSingleProduct(
  slug: string,
): Promise<ProductType | null> {
  try {
    const res = await fetcher<any>(`/products/${slug}`);
    return res.data?.product || null;
  } catch (error) {
    return null;
  }
}

export async function getRecentProducts(): Promise<ProductType[]> {
  const res = await fetcher<any>("/home/products/latest");
  return res.data.products;
}

export async function getSuggestedProducts(): Promise<ProductType[]> {
  const res = await fetcher<any>("/home/products/suggested");
  return res.data.products;
}

export async function getFeaturedProducts(): Promise<ProductType[]> {
  const res = await fetcher<any>("/home/products/common");
  return res.data.products;
}

export async function getMostOrderedProducts(): Promise<ProductType[]> {
  const res = await fetcher<any>("/home/products/most-orderd");
  return res.data.products;
}

export async function getProductsSiteMap(): Promise<ProductSiteMap[]> {
  const res = await fetcher<any>(`/products/site-map`, {
    next: {
      revalidate: 60,
      tags: ["products-site-map"],
    },
  });
  return res.data.products;
}
