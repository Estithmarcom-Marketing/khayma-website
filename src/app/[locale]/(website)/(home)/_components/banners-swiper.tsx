"use client"

import Image from "next/image"
import swiper1 from "@/assets/swiper1.jpg"
import swiper2 from "@/assets/swiper2.jpg"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import Link from "next/link"

export default function BannersSwiper() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  return (
    <div className="flex flex-col md:flex-row gap-4">
      <Link href={`/`} className="w-full md:w-[66.7666%]">
        <Image src={swiper1} alt={t("swiper.img1")} className="w-full h-auto" />
      </Link>
      <Link href={`/`} className="w-full md:w-[37.3333%]">
        <Image src={swiper2} alt={t("swiper.img2")} className="w-full h-auto" />
      </Link>
    </div>
  )
}
