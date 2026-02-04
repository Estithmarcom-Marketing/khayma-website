"use client"

import ShowAll from "@/components/show-all-button"
import SingleProduct from "@/components/single-product"
import SingleProductSkeleton from "@/components/single-product-skeleton"
import SpecialHeader from "@/components/special-header"
import useAxios from "@/hooks/use-axios"
import { useLocale } from "@/hooks/use-locale"
import { getMostOrderedProductsClient } from "@/lib/apis/productsClient"
import { getTranslator } from "@/lib/i18n"
import { useQuery } from "@tanstack/react-query"

export default function MostSaled() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const Axios = useAxios()

  const {data: products} = useQuery({
    queryKey: ["most-ordered-products"],
    queryFn: () => getMostOrderedProductsClient(Axios)
  })

  return (
    <div>
      <header className="flex gap-x-2 gap-y-10 flex-wrap justify-between items-center">
        <SpecialHeader title={t("bestSelling.title")} size="large" />
        <ShowAll link={`/`} />
      </header>
      <section className="pb-10 special-grid">
        {products ? (
          products.map((product) => (
            <SingleProduct invalidate={["most-ordered-products"]} key={product.id} product={product} />
          ))
        ) : (
          <SingleProductSkeleton />
        )}
      </section>
    </div>
  )
}
