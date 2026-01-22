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
import { Quote } from "lucide-react"

export default function HomeReviews() {
  const locale = useLocale()
  const { t } = getTranslator(locale)

  const reviews = [
    {
      comment: "المنتجات مميزة و جميلة و تعامل راقي",
      username: "محمود محمد",
    },
    {
      comment: "المنتجات مميزة و جميلة و تعامل راقي",
      username: "محمود محمد",
    },
    {
      comment: "المنتجات مميزة و جميلة و تعامل راقي",
      username: "محمود محمد",
    },
    {
      comment: "المنتجات مميزة و جميلة و تعامل راقي",
      username: "محمود محمد",
    },
  ]

  return (
    <div>
      <header>
        <SpecialHeader title={t("reviews.title")} size="large" />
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
          {reviews.map((el, index) => (
            <MarqueeItem
              key={index}
              className="bg-[#F9F8F6] mx-10 relative rounded-xl p-10 text-center"
            >
              <p className="mb-2">{el.comment}</p>
              <span className="text-sm font-bold text-[#666]">
                {el.username}
              </span>
              <Quote
                className="text-(--main-color) absolute start-5 top-5 fill-(--main-color)"
                size={20}
              />
            </MarqueeItem>
          ))}
        </MarqueeContent>
      </Marquee>
    </div>
  )
}
