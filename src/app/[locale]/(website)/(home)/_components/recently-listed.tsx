"use client";

import ShowAll from "@/components/show-all-button";
import SingleProduct from "@/components/single-product";
import SingleProductSkeleton from "@/components/single-product-skeleton";
import SpecialHeader from "@/components/special-header";
import useAxios from "@/hooks/use-axios";
import { useLocale } from "@/hooks/use-locale";
import { getRecentProductsClient } from "@/lib/apis/productsClient";
import { getTranslator } from "@/lib/i18n";
import { ProductType } from "@/lib/types/product";
import { useQuery } from "@tanstack/react-query";

export default function RecentlyListed() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const Axios = useAxios();

  const { data: products } = useQuery({
    queryKey: ["recent-products"],
    queryFn: () => getRecentProductsClient(Axios),
  });

  return (
    <div>
      <header className="flex gap-x-2 gap-y-10 flex-wrap justify-between items-center">
        <SpecialHeader title={t("recentlyListed.title")} size="large" />
        <ShowAll link={`/shop`} />
      </header>
      <section className="pb-10 special-grid">
        {products ? (
          products.map((product: any) => (
            <SingleProduct invalidate={["recent-products"]} key={product.id} product={product} />
          ))
        ) : (
          <SingleProductSkeleton />
        )}
      </section>
    </div>
  );
}
