"use client";

import { RenderElementLocale } from "@/helper/render-element-locale";
import useAxios from "@/hooks/use-axios";
import { useLocale } from "@/hooks/use-locale";
import { getBannersClient } from "@/lib/apis/bannersClient";
import { getTranslator } from "@/lib/i18n";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

export default function OffersBanners() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();

  const { data: banners } = useQuery({
    queryKey: ["banners"],
    queryFn: () => getBannersClient(Axios),
  });

  return (
    <div className="w-full block bg-gray-100 aspect-6/1 relative">
      {banners?.under_category && banners?.under_category[0]?.banners[0]?.url && (
        <Link href={banners.under_category[0].redirect_url}>
          <Image
            fill
            src={banners?.under_category[0].banners[0].url as any}
            alt={RenderElementLocale(
              "title",
              locale,
              banners?.under_category[0],
            )}
            className="w-full h-auto"
          />
          )
        </Link>
      )}
    </div>
  );
}
