"use client"

import Image from "next/image"
import Link from "next/link"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { LanguageSelector } from "@/components/language-selector"
import logoImg from "@/assets/alkhimah-logo-1.png"
import { Heart, ShoppingCart, User } from "lucide-react"
import SearchInput from "./search-input"
import WebsiteSideBar from "./side-bar"

export default function NavBar() {
  const locale = useLocale()
  const { t } = getTranslator(locale)

  return (
    <>
      <nav className="bg-white py-1 border-b">
        <div className="container mx-auto px-4">
          <div className="flex items-center gap-5 justify-between h-16">
            <div className="sm:hidden min-w-[63.72px]">
              <WebsiteSideBar />
            </div>
            <Link href={`/`} className="flex items-center">
              <Image
                src={logoImg.src}
                alt="alkimah logo"
                width={120}
                height={54}
                className="object-contain"
              />
            </Link>

            <div className="flex-1 hidden md:block">
              <SearchInput />
            </div>

            <div className="flex items-center gap-3">
              <Link
                href={`/login`}
                className="text-[#666] hidden sm:flex text-[12px] gap-2 items-center hover:underline"
              >
                <span>
                  <User size={18} />
                </span>
                <span>{t("login.title")}</span>
              </Link>

              <span className="text-[#666] hidden sm:block text-sm">|</span>

              <Link className="text-[#666]" href={`/`}>
                <Heart size={18} />
              </Link>

              <span className="text-[#666] text-sm">|</span>

              <Link className="text-[#666]" href={`/`}>
                <ShoppingCart size={18} />
              </Link>

              <div className="hidden sm:block">
                <LanguageSelector />
              </div>
            </div>
          </div>
          <div className="block md:hidden w-full my-2">
            <SearchInput />
          </div>
        </div>
      </nav>
    </>
  )
}
