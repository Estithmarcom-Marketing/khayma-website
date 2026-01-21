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
      <div className="mainSwiper">
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
          spaceBetween={5}
          slidesPerView="auto"
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
        >
          <SwiperSlide className="w-full xl:w-[65%]!">
            <Link href="/shop" className="relative block h-50 sm:h-80 md:h-100 lg:h-132.5 w-full">
              <Image
                src={swiper1}
                fill
                className="object-cover"
                alt={t("swiper.img1")}
              />
            </Link>
          </SwiperSlide>

          <SwiperSlide className="xl:w-[35%]!">
            <Link href="/shop" className="relative block h-50 sm:h-80 md:h-100 lg:h-132.5 w-full">
              <Image
                src={swiper2}
                fill
                className="object-cover"
                alt={t("swiper.img2")}
              />
            </Link>
          </SwiperSlide>
        </Swiper>
      </div>
    </>
  )
}
