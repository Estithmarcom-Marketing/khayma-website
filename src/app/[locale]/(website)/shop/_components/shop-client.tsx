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
import {
  Drawer,
  DrawerContent,
  DrawerDescription,
  DrawerHeader,
  DrawerTitle,
  DrawerTrigger,
} from "@/components/ui/drawer"
import { useSearchParams } from "next/navigation"

export default function ShopClient() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const [sortType, setSortType] = useState("latest")
  const searchParams = useSearchParams()
  const search = searchParams.get("q")
  console.log(search)

  const sortOptions = [
    { value: "latest", label: t("shop.sortLatest") },
    { value: "oldest", label: t("shop.sortOldest") },
    { value: "highest", label: t("shop.sortHighestPrice") },
    { value: "lowest", label: t("shop.sortLowestPrice") },
  ]

  return (
    <>
      <SpecialHeader size="large" title={t("shop.title")} />
      {search && (
        <p className="text-[12px]">
            {t("search.resultsFor")}<span className="font-bold text-(--main-color)">"{search}"</span>
        </p>
      )}
      <div className="flex flex-wrap gap-2 items-center justify-end">
        <Drawer>
          <DrawerTrigger className="text-[12px] text-[#666] sm:hidden group px-4 py-2 border cursor-pointer hover:bg-black hover:text-white duration-300 rounded-sm flex gap-2 items-center">
            <ListFilter size={14} />
            <span>{t("filters.title")}</span>
          </DrawerTrigger>
          <DrawerContent className="max-h-[90vh]">
            <DrawerHeader className="sr-only">
              <DrawerTitle>{t("filters.header")}</DrawerTitle>
              <DrawerDescription>{t("filters.description")}</DrawerDescription>
            </DrawerHeader>
            <div className="overflow-y-auto">
              <Filters isDrawer />
            </div>
          </DrawerContent>
        </Drawer>
        <Select value={sortType} onValueChange={setSortType}>
          <SelectTrigger
            dir={locale === "ar" ? "rtl" : "ltr"}
            className="w-60 truncate cursor-pointer text-[12px] bg-white shadow-none focus-visible:ring-0 outline:none text-[#666]"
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
                className="text-[#666] cursor-pointer text-[12px]"
              >
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex mt-5 gap-6">
        <div className="hidden sm:block">
          <Filters />
        </div>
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
