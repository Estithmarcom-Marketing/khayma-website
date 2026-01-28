import { getFilteredProductsServer } from "@/lib/apis/products"
import {
  HydrationBoundary,
  QueryClient,
  dehydrate,
} from "@tanstack/react-query"
import ShopClient from "./_components/shop-client"

interface ShopPageProps {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>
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
] as const

export default async function ShopPage({ searchParams }: ShopPageProps) {
  const resolvedSearchParams = await searchParams

  const params = new URLSearchParams()

  for (const key of ALLOWED_PARAMS) {
    const value = resolvedSearchParams[key]

    if (Array.isArray(value)) {
      value.forEach((v) => {
        if (v) params.append(key, v)
      })
    } else if (value) {
      params.append(key, value)
    }
  }

  const filterParams = params.toString()
    ? `?${params.toString()}`
    : ""

  const queryClient = new QueryClient()

  await queryClient.prefetchQuery({
    queryKey: ["products", filterParams],
    queryFn: () => getFilteredProductsServer(filterParams),
  })

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="container">
        <ShopClient filterParams={filterParams} />
      </div>
    </HydrationBoundary>
  )
}
