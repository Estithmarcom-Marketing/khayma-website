"use client";

import pakistan1Img from "@/assets/pakistan1.jpg";
import pakistan2Img from "@/assets/pakistan2.png";
import pakistan3Img from "@/assets/pakistan3.png";
import { RenderElementLocale } from "@/helper/render-element-locale";
import useAxios from "@/hooks/use-axios";
import { useLocale } from "@/hooks/use-locale";
import { getBannersClient } from "@/lib/apis/bannersClient";
import { getTranslator } from "@/lib/i18n";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

export default function PakistanBanners() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();

  const { data: banners } = useQuery({
    queryKey: ["banners"],
    queryFn: () => getBannersClient(Axios),
  });

  return (
    <>
      <div className="w-full mb-2 bg-gray-100 block aspect-[3.5/1] relative">
        {banners?.middle_top && banners?.middle_top[0]?.banners[0]?.url && (
          <Link href={banners.middle_top[0].redirect_url}>
            <Image
              src={banners?.middle_top[0].banners[0].url as any}
              alt={RenderElementLocale("title", locale, banners?.middle_top[0])}
              fill
              className="w-full h-auto mb-2"
            />
          </Link>
        )}
      </div>
      <div className="flex flex-col sm:flex-row gap-2">
        <div className="sm:w-[calc(50%-4px)] bg-gray-100 aspect-3/2 relative block">
          {banners?.middle_right && banners?.middle_right[0]?.banners[0]?.url && (
            <Link href={banners.middle_right[0].redirect_url}>
              <Image
                src={banners?.middle_right[0].banners[0].url as any}
                alt={RenderElementLocale(
                  "title",
                  locale,
                  banners?.middle_right[0],
                )}
                fill
              />
            </Link>
          )}
        </div>
        <div className="sm:w-[calc(50%-4px)] bg-gray-100 aspect-3/2 relative block">
          { banners?.middle_left && banners?.middle_left[0]?.banners[0]?.url && (
            <Link
              href={banners.middle_left[0].redirect_url}
            >
              <Image
                src={banners?.middle_left[0].banners[0].url as any}
                alt={RenderElementLocale(
                  "title",
                  locale,
                  banners?.middle_left[0],
                )}
                fill
              />
            </Link>
          )}
        </div>
      </div>
    </>
  );
}
