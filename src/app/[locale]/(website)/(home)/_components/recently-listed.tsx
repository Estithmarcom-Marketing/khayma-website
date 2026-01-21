"use client"

import ShowAll from "@/components/show-all-button"
import SingleProduct from "@/components/single-product"
import SpecialHeader from "@/components/special-header"
import { RenderElementLocale } from "@/helper/render-element-locale"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"

export default function RecentlyListed({products}: {products?: any}) {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  console.log(RenderElementLocale("name", locale, products?.[0]));
  return (
    <div>
      <header className="flex gap-x-2 gap-y-10 flex-wrap justify-between items-center">
        <SpecialHeader title={t("recentlyListed.title")} size="large" />
        <ShowAll link={`/`} />
      </header>
      <section className="py-10 special-grid">
        <SingleProduct />
        <SingleProduct />
        <SingleProduct />
        <SingleProduct />
        <SingleProduct />
      </section>
    </div>
  )
}
