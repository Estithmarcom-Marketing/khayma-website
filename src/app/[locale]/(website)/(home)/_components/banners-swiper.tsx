"use client"

import Image from "next/image"
import swiper1 from "@/assets/swiper1.jpg"
import swiper2 from "@/assets/swiper2.jpg"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator } from "@/lib/i18n"
import Link from "next/link"
import { Swiper, SwiperSlide } from "swiper/react"
import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Autoplay,
} from "swiper/modules"
import "swiper/css"
import "swiper/css/navigation"
import "swiper/css/pagination"
import "swiper/css/scrollbar"

export default function BannersSwiper() {
  const locale = useLocale()
  const { t } = getTranslator(locale)
  return (
    <>
      <div className="flex flex-col md:flex-row gap-2">
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
          slidesPerView="auto"
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="w-full max-w-250"
        >
          <SwiperSlide className="h-full">
            <Link
              href="/shop"
              className="relative block h-full w-full aspect-video"
            >
              <Image
                src={swiper1}
                fill
                className="object-cover"
                alt={t("swiper.img1")}
              />
            </Link>
          </SwiperSlide>
          <SwiperSlide>
            <Link
              href="/shop"
              className="relative block h-full w-full aspect-video"
            >
              <Image
                src={swiper1}
                fill
                className="object-cover"
                alt={t("swiper.img1")}
              />
            </Link>
          </SwiperSlide>
        </Swiper>
        <div className="w-full aspect-square max-h-250 flex justify-center md:w-[50%]!">
          <Link
            href="/shop"
            className="relative w-full max-w-250"
          >
            <Image
              src={swiper2}
              fill
              alt={t("swiper.img2")}
            />
          </Link>
        </div>
      </div>
    </>
  )
}
