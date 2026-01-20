"use client"

import { Input } from "@/components/ui/input";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import { Search } from "lucide-react";
import Link from "next/link";

export default function SearchInput(){
  const locale = useLocale()
  const { t } = getTranslator(locale)
  return(
    <div className="relative">
      <Input className="rounded-full focus-visible:border-border" placeholder={t("search.placeholder")} />
      <Link className="py-2 px-5 bg-(--main-color) block w-fit rounded-e-full border-s-transparent duration-300 hover:bg-(--main-hover-color) absolute end-0 top-0 border" href={``}>
        <Search className="text-white" size={18} />
      </Link>
    </div>
  )
}