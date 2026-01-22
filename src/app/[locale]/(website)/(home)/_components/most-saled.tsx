"use client"

import ShowAll from "@/components/show-all-button"
import SingleProduct from "@/components/single-product"
import SingleProductSkeleton from "@/components/single-product-skeleton"
import SpecialHeader from "@/components/special-header"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"

export default function MostSaled({ products }: { products?: any }) {
  const locale = useLocale()
  const { t } = getTranslator(locale)

  console.log("most saled" + products)

  return (
    <div>
      <header className="flex gap-x-2 gap-y-10 flex-wrap justify-between items-center">
        <SpecialHeader title={t("bestSelling.title")} size="large" />
        <ShowAll link={`/`} />
      </header>
      <section className="pb-10 special-grid">
        {products ? (
          products.map((product: any) => (
            <SingleProduct key={product.id} product={product} />
          ))
        ) : (
          <SingleProductSkeleton />
        )}
      </section>
    </div>
  )
}
