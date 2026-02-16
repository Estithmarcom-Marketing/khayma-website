"use client";

import SpecialHeader from "@/components/special-header";
import {
  Marquee,
  MarqueeContent,
  MarqueeFade,
  MarqueeItem,
} from "@/components/ui/shadcn-io/marquee";
import { RenderElementLocale } from "@/helper/render-element-locale";
import useAxios from "@/hooks/use-axios";
import { useLocale } from "@/hooks/use-locale";
import { getCategories } from "@/lib/apis/categoryClient";
import { getTranslator } from "@/lib/i18n";
import { useQuery } from "@tanstack/react-query";
import { Tent } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

export default function CategoriesMarquee() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios()

  const { data: categories } = useQuery({
    queryKey: ["categories"],
    queryFn: () => getCategories(Axios),
  });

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
          {categories?.map((category, index) => (
            <MarqueeItem>
              <Link
                href={`/shop?categories%5B%5D=${category.id}`}
                className="flex flex-col gap-2 mx-4 items-center"
                key={index}
              >
                {category.image ? (
                  <div className="rounded-full overflow-hidden relative bg-(--main-color) gap-2 w-24.5 h-24.5 shadow-sm">
                    <Image src={category.image} alt={RenderElementLocale("name", locale, category)} fill />
                  </div>
                ) : (
                  <div className="rounded-full bg-(--main-color) gap-2 px-6 py-6 shadow-sm">
                    <Tent size={50} className="text-white" />
                  </div>
                )}
                <span className="font-medium text-sm text-[#666]">
                  {RenderElementLocale("name", locale, category)}
                </span>
              </Link>
            </MarqueeItem>
          ))}
        </MarqueeContent>
      </Marquee>
    </div>
  );
}
