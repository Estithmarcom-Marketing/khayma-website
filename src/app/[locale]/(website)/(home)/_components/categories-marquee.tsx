"use client"

import SpecialHeader from "@/components/special-header"
import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from "@/components/ui/shadcn-io/marquee"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import { Tent } from "lucide-react"
import Link from "next/link"

export default function CategoriesMarquee() {
  const locale = useLocale()
  const { t } = getTranslator(locale)

  const categories = [
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "خيمة",
      icon: Tent,
    },
    {
      title: "test",
      icon: Tent,
    },
  ]

  return (
    <div>
      <header>
        <SpecialHeader title={t("categories.title")} size="large" />
      </header>
      <Marquee dir="ltr" className="mt-15">
        <MarqueeFade side="left" />
        <MarqueeFade side="right" />
        <MarqueeContent
          pauseOnHover={true}
          speed={40}
          gradient={true}
          gradientColor="white"
          gradientWidth={100}
          autoFill
          direction={locale === "ar" ? "right" : "left"}
        >
          {categories.map((category, index) => (
            <MarqueeItem>
              <Link
                href={``}
                className="flex flex-col gap-2 mx-16 items-center"
                key={index}
              >
                <div className="rounded-full bg-(--main-color) gap-2 px-6 py-6 shadow-sm">
                  <category.icon size={30} className="text-white" />
                </div>
                <span className="font-medium text-sm text-[#666]">
                  {category.title}
                </span>
              </Link>
            </MarqueeItem>
          ))}
        </MarqueeContent>
      </Marquee>
    </div>
  )
}
