"use client";

import Image from "next/image";
import swiper1 from "@/assets/swiper1.jpg";
import swiper2 from "@/assets/swiper2.jpg";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import Link from "next/link";
import { Swiper, SwiperSlide } from "swiper/react";
import {
  Navigation,
  Pagination,
  Scrollbar,
  A11y,
  Autoplay,
} from "swiper/modules";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import "swiper/css/scrollbar";
import { getBannersClient } from "@/lib/apis/bannersClient";
import useAxios from "@/hooks/use-axios";
import { useQuery } from "@tanstack/react-query";
import { RenderElementLocale } from "@/helper/render-element-locale";

export default function BannersSwiper() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();

  const { data: banners } = useQuery({
    queryKey: ["banners"],
    queryFn: () => getBannersClient(Axios),
  });

  return (
    <>
      <div className="flex flex-col md:flex-row gap-2">
        <Swiper
          modules={[Navigation, Pagination, Scrollbar, A11y, Autoplay]}
          slidesPerView="auto"
          pagination={{ clickable: true }}
          autoplay={{ delay: 5000, disableOnInteraction: false }}
          className="w-full bg-gray-100 max-w-250"
        >
          {banners?.top_right &&
            banners?.top_right[0].banners.map((el) => (
              <SwiperSlide key={el.id} className="h-full">
                <Link
                  href={banners.top_right[0].redirect_url}
                  className="relative block h-full w-full aspect-video"
                >
                  <Image
                    src={el.url}
                    fill
                    className="object-cover"
                    alt={RenderElementLocale(
                      "title",
                      locale,
                      banners?.top_right[0],
                    )}
                  />
                </Link>
              </SwiperSlide>
            ))}
        </Swiper>
        <div className="w-full aspect-square max-h-250 bg-gray-100 flex justify-center md:w-[50%]!">
          {banners?.top_left && banners?.top_left[0]?.banners[0]?.url && (
            <Link
              href={banners.top_left[0].redirect_url}
              className="relative w-full max-w-250"
            >
              <Image
                src={banners?.top_left[0].banners[0].url as any}
                fill
                alt={t("swiper.img2")}
              />
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
