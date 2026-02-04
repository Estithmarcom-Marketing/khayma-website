"use client";

import ShowAll from "@/components/show-all-button";
import SingleProduct from "@/components/single-product";
import SingleProductSkeleton from "@/components/single-product-skeleton";
import SpecialHeader from "@/components/special-header";
import useAxios from "@/hooks/use-axios";
import { useLocale } from "@/hooks/use-locale";
import { getFeaturedProductsClient } from "@/lib/apis/productsClient";
import { getTranslator } from "@/lib/i18n";
import { useQuery } from "@tanstack/react-query";

export default function FeaturedProducts() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();

  const { data: products } = useQuery({
    queryKey: ["featured-products"],
    queryFn: () => getFeaturedProductsClient(Axios),
  });

  return (
    <div>
      <header className="flex gap-x-2 gap-y-10 flex-wrap justify-between items-center">
        <SpecialHeader title={t("featuredProducts.title")} size="large" />
        <ShowAll link={`/`} />
      </header>
      <section className="pb-10 special-grid">
        {products ? (
          products.map((product) => (
            <SingleProduct invalidate={["featured-products"]} key={product.id} product={product} />
          ))
        ) : (
          <SingleProductSkeleton />
        )}
      </section>
    </div>
  );
}
