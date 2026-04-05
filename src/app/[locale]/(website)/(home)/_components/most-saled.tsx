"use client";

import ShowAll from "@/components/show-all-button";
import SingleProduct from "@/components/single-product";
import SingleProductSkeleton from "@/components/single-product-skeleton";
import SpecialHeader from "@/components/special-header";
import useAxios from "@/hooks/use-axios";
import { useLocale } from "@/hooks/use-locale";
import { getMostOrderedProductsClient } from "@/lib/apis/productsClient";
import { getTranslator } from "@/lib/i18n";
import { useQuery } from "@tanstack/react-query";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
} from "@/components/ui/carousel";
import { useEffect, useState } from "react";
import type { CarouselApi } from "@/components/ui/carousel";
import { ArrowLeft, ArrowRight } from "lucide-react";

export default function MostSaled() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);

  const { data: products } = useQuery({
    queryKey: ["most-ordered-products"],
    queryFn: () => getMostOrderedProductsClient(Axios),
  });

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
      <header className="flex gap-x-2 mb-6 flex-wrap justify-between items-start flex-col sm:flex-row">
        <SpecialHeader title={t("bestSelling.title")} size="large" />
        <div className="flex justify-between w-full sm:w-fit sm:justify-normal items-center gap-3">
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
          <ShowAll link={`/shop?best_sellers=1`} />
        </div>
      </header>

      {products ? (
        <div className="relative">
          <Carousel
            setApi={setApi}
            opts={{
              align: "start",
              loop: false,
              dragFree: true,
              direction: isRtl ? "rtl" : "ltr",
            }}
            className="w-full"
          >
            <CarouselContent className="-ml-2 md:-ml-4">
              {products.map((product) => (
                <CarouselItem
                  key={product.id}
                  className="pl-2 md:pl-4 carousel-mobile basis-1/2 md:basis-1/3 lg:basis-1/4 xl:basis-1/5"
                >
                  <SingleProduct
                    invalidate={["most-ordered-products"]}
                    product={product}
                  />
                </CarouselItem>
              ))}
            </CarouselContent>
          </Carousel>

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
        </div>
      ) : (
        <div className="special-grid">
          <SingleProductSkeleton />
        </div>
      )}
    </div>
  );
}
