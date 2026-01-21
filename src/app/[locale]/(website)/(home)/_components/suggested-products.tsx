"use client"

import ShowAll from "@/components/show-all-button"
import SingleProduct from "@/components/single-product"
import SingleProductSkeleton from "@/components/single-product-skeleton"
import SpecialHeader from "@/components/special-header"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"

export default function SuggestedProducts() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  return (
    <div>
      <header className="flex gap-x-2 gap-y-10 flex-wrap justify-between items-center">
        <SpecialHeader title={t("suggested.title")} size="large" />
        <ShowAll link={`/`} />
      </header>
      <section className="py-10 special-grid">
        <SingleProductSkeleton />
        <SingleProductSkeleton />
        <SingleProductSkeleton />
        <SingleProductSkeleton />
        <SingleProductSkeleton />
      </section>
    </div>
  )
}
