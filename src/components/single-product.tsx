"use client"

import productImg from "@/assets/product.jpg"
import Image from "next/image"
import { Button } from "./ui/button"
import { BellRing, Heart } from "lucide-react"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { ProductType } from "@/lib/types/product"
import { RenderElementLocale } from "@/helper/render-element-locale"
import image_placeholder from "@/assets/image_placeholder.jpg"

export default function SingleProduct({ product }: { product?: ProductType }) {
  const locale = useLocale()
  const { t } = getTranslator(locale)

  return (
    <div className="relative group p-4 border rounded-md">
      <div className="w-full">
        {/* <Image src={productImg} alt={`ttt`} className="w-full h-auto" /> */}
        <div className="relative w-full aspect-square">
          <Image
            fill
            src={product?.images[0]?.url || image_placeholder}
            alt={product?.images[0]?.name || "no image"}
            className="object-cover aspect-square"
          />
        </div>
      </div>
      <span className="inline-block my-2 text-[10px] px-2 py-1 border rounded-full">
        {RenderElementLocale("name", locale, product?.category)}
      </span>
      <h6 className="mt-2 text-sm font-bold">
        {RenderElementLocale("name", locale, product)}
      </h6>
      <div className="flex gap-2 mt-2 items-center">
        <p className="text-lg font-bold text-(--main-color)">10 ريال</p>
        <span className="text-[12px] text-[#666]">
          <del>17 ريال</del>
        </span>
      </div>
      <Button className="mt-4 h-12 w-full">{t("product.addToCart")}</Button>
      {/* <Button className="mt-4 h-12 w-full hover:bg-(--main-color) hover:text-white bg-white text-(--main-color)">
        <BellRing size={18} /> {t("product.sendNofification")}
      </Button> */}
      <button
        className="text-[#666] cursor-pointer absolute top-2 start-2 opacity-0 duration-300 group-hover:opacity-100"
        aria-label="wishlist"
      >
        <Heart size={18} />
      </button>
      {/* <span className="text-[10px] absolute top-2 end-2 text-white rounded-full py-1 px-4 bg-red-600">{t("product.outofstock")}</span> */}
      <span className="text-[10px] cursor-pointer absolute top-2 end-2 text-white rounded-full py-1 px-4 bg-(--main-color)">
        20% {t("product.sale")}
      </span>
    </div>
  )
}
