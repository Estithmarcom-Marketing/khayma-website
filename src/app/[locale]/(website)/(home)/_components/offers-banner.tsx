"use client"

import offersImg from "@/assets/offers.jpg"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import Image from "next/image"

export default function OffersBanners() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  return (
    <div className="w-full">
      <Image src={offersImg} alt={t("offers.img")} className="w-full h-auto" />
    </div>
  )
}
