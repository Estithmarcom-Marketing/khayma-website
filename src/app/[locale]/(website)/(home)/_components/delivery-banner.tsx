"use client"

import deleveryImg from "@/assets/delivery.jpg"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import Image from "next/image"
import Link from "next/link"

export default function DeliveryBanner() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  return (
    <Link href={`/`} className="w-full">
      <Image src={deleveryImg} alt={t("offers.img")} className="w-full h-auto" />
    </Link>
  )
}
