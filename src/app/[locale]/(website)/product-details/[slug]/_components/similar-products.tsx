"use client";

import ShowAll from "@/components/show-all-button";
import SingleProduct from "@/components/single-product";
import SingleProductSkeleton from "@/components/single-product-skeleton";
import SpecialHeader from "@/components/special-header";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import { ProductType } from "@/lib/types/product";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import type { CarouselApi } from "@/components/ui/carousel";

export default function SimilarProducts({
  products,
  invalidate,
}: {
  products: ProductType[] | undefined;
  invalidate: any[];
}) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap());

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap());
    });
  }, [api]);

  return (
    <div className="pb-10">
      <header className="flex gap-x-2 flex-wrap justify-between mb-6">
        <SpecialHeader title={t("similarProducts.title")} size="large" />
        <ShowAll link={`/`} />
      </header>

      <div className="relative">
        {!products ? (
          <div className="special-grid">
            <SingleProductSkeleton />
            <SingleProductSkeleton />
            <SingleProductSkeleton />
            <SingleProductSkeleton />
            <SingleProductSkeleton />
          </div>
        ) : (
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: true,
              direction: locale === "ar" ? "rtl" : "ltr",
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {products.map((product) => (
                <CarouselItem
                  key={product.id}
                  className="pl-2 md:pl-4 carousel-mobile basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                >
                  <SingleProduct invalidate={invalidate} product={product} />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>
        )}

        {products && (
          <div className="flex justify-center gap-2 mt-4">
            {Array.from({ length: count }).map((_, index) => (
              <button
                key={index}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  index === current
                    ? "w-8 bg-(--main-color)"
                    : "w-2 bg-gray-300 hover:bg-gray-400"
                }`}
                onClick={() => api?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
