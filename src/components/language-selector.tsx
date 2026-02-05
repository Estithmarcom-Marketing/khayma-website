"use client"

import { useRouter, usePathname } from "next/navigation"
import { useState } from "react"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import Flag_AR from "./flags/flag_ar"
import Flag_EN from "./flags/flag_en"
import { useLocale } from "@/hooks/use-locale"

const LANGUAGES = [
  {
    code: "en",
    label: <Flag_EN />,
    title: "EN",
  },
  {
    code: "ar",
    label: <Flag_AR />,
    title: "AR",
  },
]

interface LanguageSelectorProbs {
  width?: "full" | "fit"
}

export function LanguageSelector({width}: LanguageSelectorProbs) {
  const router = useRouter()
  const locale = useLocale()
  const pathname = usePathname()
  const [isLoading, setIsLoading] = useState(false)

  const currentLocale = pathname.split("/")[1] || "ar"

  const handleLanguageChange = (locale: string) => {
    if (locale === currentLocale) return

    setIsLoading(true)

    document.cookie = `alkhimah_lang=${locale}; path=/; max-age=31536000`

    const segments = pathname.split("/")
    segments[1] = locale
    const newPathname = segments.join("/")

    router.push(newPathname)
  }

  return (
    <Select value={currentLocale} onValueChange={handleLanguageChange}>
      <SelectTrigger
        className={`focus-visible:ring-0 text-[11px] bg-white text-[#666] shadow-none ${width === "full" ? "w-full" : "w-fit border-none"}`}
        aria-label={locale == "en" ? "Lang select" : "اختيار اللغة"}
        disabled={isLoading}
      >
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {LANGUAGES.map((lang) => (
          <SelectItem
            className="text-[11px] text-[#666] hover:text-[#666]!"
            key={lang.code}
            value={lang.code}
          >
            {lang.label} {lang.title}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
