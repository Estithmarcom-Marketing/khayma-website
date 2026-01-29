"use client"

import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import Link from "next/link";

export default function ShowAll({link}: {link: string}){
  const locale = useLocale()
  const { t } = getTranslator(locale)

  return(
    <Link className="py-2 h-fit duration-300 hover:bg-(--main-hover-color) px-4 bg-(--main-color) rounded-sm text-sm text-white font-bold" href={link}>{t("buttons.showall")}</Link>
  )
}