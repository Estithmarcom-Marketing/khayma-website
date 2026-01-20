"use client"

import tabbyImg from "@/assets/tabby.png"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import Image from "next/image"
import Link from "next/link"

export default function TabbyBanner() {
  const locale = useLocale()
  const { t } = getTranslator(locale)

  return (
    <Link href={`/`} className="w-full block">
      <Image src={tabbyImg} alt={t("offers.img")} className="w-full h-auto" />
    </Link>
  )
}
