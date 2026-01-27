"use client"

import Image from "next/image"
import { Button } from "./ui/button"
import { BellRing, Heart, Minus, Plus } from "lucide-react"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { ProductType } from "@/lib/types/product"
import { RenderElementLocale } from "@/helper/render-element-locale"
import image_placeholder from "@/assets/image_placeholder.jpg"
import { toast } from "sonner"
import { useMemo } from "react"
import { useCartStore } from "@/store/cart"
import Link from "next/link"

export default function SingleProduct({ product }: { product?: ProductType }) {
  const locale = useLocale()
  const { t } = getTranslator(locale)

  return (
    <div className="relative group p-4 border rounded-md">
      <div className="w-full">
        <div className="relative w-full aspect-square">
          <Image
            fill
            src={product?.images[0]?.url || image_placeholder}
            alt={product?.images[0]?.name || "no image"}
            className="object-cover aspect-square"
            loading={product?.images[0]?.url ? "lazy" : "eager"}
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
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
        <p className="text-lg font-bold text-(--main-color)">
          {(product?.min_price || 0) - (product?.max_offer || 0)}{" "}
          {t("currency")}
        </p>
        {product?.max_offer && (
          <span className="text-[12px] text-[#666]">
            <del>{product?.min_price} {t("currency")}</del>
          </span>
        )}
      </div>

      <Link
        href={`/product-details/${RenderElementLocale("slug", locale, product)}`}
        className="mt-4 bg-(--main-color) hover:bg-(--main-hover-color) text-white rounded-sm flex justify-center items-center h-12 w-full duration-300"
      >
        {t("product.viewProduct")}
      </Link>

      <button
        className="text-[#666] cursor-pointer absolute top-2 start-2 opacity-0 duration-300 group-hover:opacity-100"
        aria-label={t("product.addToWishlist")}
      >
        <Heart size={18} />
      </button>
      {/* <Button className="mt-4 h-12 w-full hover:bg-(--main-color) hover:text-white bg-white text-(--main-color)">
        <BellRing size={18} /> {t("product.sendNofification")}
      </Button> */}
      {/* <span className="text-[10px] absolute top-2 end-2 text-white rounded-full py-1 px-4 bg-red-600">{t("product.outofstock")}</span> */}

      <span className="text-[10px] cursor-pointer absolute top-2 end-2 text-white rounded-full py-1 px-4 bg-(--main-color)">
        20% {t("product.sale")}
      </span>
    </div>
  )
}
