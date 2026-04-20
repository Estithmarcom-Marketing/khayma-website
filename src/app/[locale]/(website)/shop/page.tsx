import { getFilteredProductsServer } from "@/lib/apis/products";
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query";
import ShopClient from "./_components/shop-client";
import { Metadata } from "next";
import { getTranslator, Locale } from "@/lib/i18n";

interface ShopPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
  params: Promise<{ locale: Locale }>;
}

const ALLOWED_PARAMS = [
  "min_price",
  "max_price",
  "categories[]",
  "brands[]",
  "rating",
  "has_offer",
  "colors[]",
  "search",
  "order_by",
  "sort_by",
  "best_sellers",
] as const;

export async function generateMetadata({
  searchParams,
  params,
}: ShopPageProps): Promise<Metadata> {
  const resolvedSearchParams = await searchParams;
  const { locale } = await params;
  const { t } = getTranslator(locale);

  const searchQuery = resolvedSearchParams.search as string | undefined;

  if (searchQuery) {
    return {
      title: t("meta.shop.searchTitle").replace("{query}", searchQuery),
      description: t("meta.shop.searchDescription").replace(
        "{query}",
        searchQuery,
      ),
      keywords: t("meta.shop.keywords"),
    };
  }

  return {
    title: t("meta.shop.title"),
    description: t("meta.shop.description"),
    keywords: t("meta.shop.keywords"),
  };
}

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const resolvedSearchParams = await searchParams;

  const params = new URLSearchParams();

  for (const key of ALLOWED_PARAMS) {
    const value = resolvedSearchParams[key];

    if (Array.isArray(value)) {
      value.forEach((v) => {
        if (v) params.append(key, v);
      });
    } else if (value) {
      params.append(key, value);
    }
  }

  const filterParams = params.toString() ? `?${params.toString()}` : null;

  const queryClient = new QueryClient();

  await queryClient.prefetchInfiniteQuery({
    queryKey: ["products", filterParams],
    queryFn: () => getFilteredProductsServer(filterParams),
    initialPageParam: 1,
  });

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="container">
        <ShopClient />
      </div>
    </HydrationBoundary>
  );
}
