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
import { ArrowLeft, ArrowRight } from "lucide-react";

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
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  useEffect(() => {
    if (!api) return;

    const updateState = () => {
      setCount(api.scrollSnapList().length);
      setCurrent(api.selectedScrollSnap());
      setCanScrollPrev(api.canScrollPrev());
      setCanScrollNext(api.canScrollNext());
    };

    updateState();

    api.on("select", updateState);
    api.on("reInit", updateState);

    return () => {
      api.off("select", updateState);
      api.off("reInit", updateState);
    };
  }, [api]);

  const isRtl = locale === "ar";

  const isPrevDisabled = isRtl ? !canScrollNext : !canScrollPrev;
  const isNextDisabled = isRtl ? !canScrollPrev : !canScrollNext;

  const scrollPrev = () => {
    if (isPrevDisabled) return;
    isRtl ? api?.scrollNext() : api?.scrollPrev();
  };

  const scrollNext = () => {
    if (isNextDisabled) return;
    isRtl ? api?.scrollPrev() : api?.scrollNext();
  };

  return (
    <div className="pb-10">
      <header className="flex gap-x-2 flex-wrap items-start justify-between mb-6">
        <SpecialHeader title={t("similarProducts.title")} size="large" />
        {products && (
          <div
            className={`flex ${isRtl ? "flex-row-reverse" : ""} items-center gap-5`}
          >
            <button
              onClick={scrollPrev}
              disabled={isPrevDisabled}
              className={`flex items-center justify-center transition-opacity duration-300 ${
                isPrevDisabled
                  ? "opacity-30 cursor-not-allowed"
                  : "cursor-pointer"
              }`}
              aria-label="Previous products"
            >
              <ArrowLeft
                className={`w-6 h-6 transition-colors duration-300 ${
                  isPrevDisabled
                    ? "text-gray-400"
                    : "text-gray-500 hover:text-black"
                }`}
              />
            </button>
            <span className="text-border">|</span>
            <button
              onClick={scrollNext}
              disabled={isNextDisabled}
              className={`flex items-center justify-center transition-opacity duration-300 ${
                isNextDisabled
                  ? "opacity-30 cursor-not-allowed"
                  : "cursor-pointer"
              }`}
              aria-label="Next products"
            >
              <ArrowRight
                className={`w-6 h-6 transition-colors duration-300 ${
                  isNextDisabled
                    ? "text-gray-400"
                    : "text-gray-500 hover:text-black"
                }`}
              />
            </button>
          </div>
        )}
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
              loop: false,
              dragFree: true,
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
                onClick={() => api?.scrollTo(index)}
                aria-label={`Go to slide ${index + 1}`}
                aria-current={index === current}
                className="w-4 h-4 flex items-center justify-center cursor-pointer"
              >
                <span
                  className={`rounded-full transition-all duration-300 ${
                    index === current
                      ? "w-6 h-2 bg-[var(--main-color)]"
                      : "w-2 h-2 bg-gray-300 hover:bg-gray-400"
                  }`}
                />
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
