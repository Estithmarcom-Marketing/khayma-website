"use client"

import ShowAll from "@/components/show-all-button"
import SingleProduct from "@/components/single-product"
import SingleProductSkeleton from "@/components/single-product-skeleton"
import SpecialHeader from "@/components/special-header"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { ProductType } from "@/lib/types/product"

export default function FeaturedProducts({ products }: { products?: ProductType[] }) {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  return (
    <div>
      <header className="flex gap-x-2 gap-y-10 flex-wrap justify-between items-center">
        <SpecialHeader title={t("featuredProducts.title")} size="large" />
        <ShowAll link={`/`} />
      </header>
      <section className="pb-10 special-grid">
        {products ? (
          products.map((product) => (
            <SingleProduct key={product.id} product={product} />
          ))
        ) : (
          <SingleProductSkeleton />
        )}
      </section>
    </div>
  )
}
