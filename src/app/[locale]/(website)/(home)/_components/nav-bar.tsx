"use client"

import Image from "next/image"
import Link from "next/link"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { LanguageSelector } from "@/components/language-selector"
import logoImg from "@/assets/alkhimah-logo-1.png"
import { LocaleType } from "@/lib/types/locale"
import { Heart, Menu, ShoppingCart, User, X } from "lucide-react"
import { useState } from "react"
import SearchInput from "./search-input"

export default function NavBar() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  return (
    <nav className="bg-white py-1 border-b">
      <div className="container mx-auto px-4">
        <div className="flex items-center gap-5 justify-between h-16">
          <Link href={`/${locale}`} className="flex items-center">
            <Image
              src={logoImg.src}
              alt="alkimah logo"
              width={120}
              height={54}
              className="object-contain"
            />
          </Link>

          <SearchInput />

          <div className="flex items-center gap-3">
            <Link
              href={`/${locale}/login`}
              className="text-[#666] text-[12px] flex gap-2 items-center hover:underline"
            >
              <span>
                <User size={18} />
              </span>
              <span>{t("login.title")}</span>
            </Link>

            <span className="text-[#666] text-sm">|</span>

            <Link className="text-[#666]" href={`/`}>
              <Heart size={18} />
            </Link>

            <span className="text-[#666] text-sm">|</span>

            <Link className="text-[#666]" href={`/`}>
              <ShoppingCart size={18} />
            </Link>

            <LanguageSelector />

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="md:hidden p-2"
              aria-label="Toggle menu"
            >
              {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
            </button>
          </div>
        </div>
      </div>
    </nav>
  )
}
