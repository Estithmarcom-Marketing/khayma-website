"use client"

import pakistan1Img from "@/assets/pakistan1.jpg"
import pakistan2Img from "@/assets/pakistan2.png"
import pakistan3Img from "@/assets/pakistan3.png"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import Image from "next/image"
import Link from "next/link"

export default function PakistanBanners() {
  const locale = useLocale()
  const { t } = getTranslator(locale)

  return (
    <>
      <Link href={`/`} className="w-full">
        <Image
          src={pakistan1Img}
          alt={t("offers.img")}
          className="w-full h-auto mb-2"
        />
      </Link>
      <div className="flex flex-col sm:flex-row gap-2">
        <Link href={`/`} className="sm:w-[calc(50%-4px)]">
          <Image
            src={pakistan3Img}
            alt={t("offers.img")}
          />
        </Link>
        <Link href={`/`} className="sm:w-[calc(50%-4px)]">
          <Image
            src={pakistan2Img}
            alt={t("offers.img")}
          />
        </Link>
      </div>
    </>
  )
}
