"use client"
import SingleProduct from "@/components/single-product"
import SpecialHeader from "@/components/special-header"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { useState } from "react"
import { ListFilter } from "lucide-react"
import Filters from "@/components/filters"

export default function ShopClient() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const [sortType, setSortType] = useState("latest")

  const sortOptions = [
    { value: "latest", label: t("shop.sortLatest") },
    { value: "oldest", label: t("shop.sortOldest") },
    { value: "highest", label: t("shop.sortHighestPrice") },
    { value: "lowest", label: t("shop.sortLowestPrice") },
  ]

  return (
    <>
      <div className="flex gap-x-10 justify-between flex-wrap">
        <SpecialHeader size="large" title={t("shop.title")} />
        <Select value={sortType} onValueChange={setSortType}>
          <SelectTrigger
            dir={locale === "ar" ? "rtl" : "ltr"}
            className="w-50 text-[12px] bg-white shadow-none focus-visible:ring-0 outline:none text-[#666]"
          >
            <div className="flex gap-2 items-center">
              <ListFilter className="text-(--main-color)" />
              <div className="flex items-center gap-1">
                <p>{t("shop.sortTitle")}:</p>
                <SelectValue />
              </div>
            </div>
          </SelectTrigger>
          <SelectContent>
            {sortOptions.map((option) => (
              <SelectItem
                key={option.value}
                value={option.value}
                className="text-[#666] text-[12px]"
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex gap-6">
        <Filters />
        <div className="flex-1">
          <div className="special-grid">
            <SingleProduct />
            <SingleProduct />
            <SingleProduct />
            <SingleProduct />
            <SingleProduct />
            <SingleProduct />
            <SingleProduct />
            <SingleProduct />
            <SingleProduct />
            <SingleProduct />
            <SingleProduct />
            <SingleProduct />
            <SingleProduct />
          </div>
        </div>
      </div>
    </>
  )
}
