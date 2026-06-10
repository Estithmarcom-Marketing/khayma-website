import { MetadataRoute } from "next";
import { getProductsSiteMap } from "@/lib/apis/products";

export const revalidate = 86400;

const SITE_URL = "https://alkhimah.com";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const products = await getProductsSiteMap();

  const productEntries: MetadataRoute.Sitemap = products.flatMap((product) => [
    {
      url: `${SITE_URL}/en/product-details/${product.slug_en}`,
      lastModified: new Date(),
    },
    {
      url: `${SITE_URL}/ar/product-details/${product.slug_ar}`,
      lastModified: new Date(),
    },
  ]);

  return [
    { url: `${SITE_URL}/`, lastModified: new Date() },
    { url: `${SITE_URL}/shop`, lastModified: new Date() },
    { url: `${SITE_URL}/contact-us`, lastModified: new Date() },
    { url: `${SITE_URL}/help`, lastModified: new Date() },
    { url: `${SITE_URL}/tent-customization`, lastModified: new Date() },
    ...productEntries,
  ];
}