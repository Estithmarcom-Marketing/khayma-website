"use client";

import deleveryImg from "@/assets/delivery.jpg";
import { RenderElementLocale } from "@/helper/render-element-locale";
import useAxios from "@/hooks/use-axios";
import { useLocale } from "@/hooks/use-locale";
import { getBannersClient } from "@/lib/apis/bannersClient";
import { getTranslator } from "@/lib/i18n";
import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import Link from "next/link";

export default function DeliveryBanner() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();

  const { data: banners } = useQuery({
    queryKey: ["banners"],
    queryFn: () => getBannersClient(Axios),
  });

  return (
    <div className="w-full block bg-gray-100 relative aspect-3/1">
      {banners?.bottom && banners?.bottom[0]?.banners[0]?.url && (
        <Link href={banners.bottom[0].redirect_url}>
          <Image
            src={banners?.bottom[0].banners[0].url as any}
            alt={RenderElementLocale("title", locale, banners?.bottom[0])}
            className="w-full h-auto"
            fill
          />
        </Link>
      )}
    </div>
  );
}
