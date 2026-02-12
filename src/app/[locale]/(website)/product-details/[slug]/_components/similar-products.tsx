"use client";

import ShowAll from "@/components/show-all-button";
import SingleProduct from "@/components/single-product";
import SingleProductSkeleton from "@/components/single-product-skeleton";
import SpecialHeader from "@/components/special-header";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import { ProductType } from "@/lib/types/product";

export default function SimilarProducts({
  products,
  invalidate
}: {
  products: ProductType[] | undefined;
  invalidate: any[]
}) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  return (
    <div>
      <header className="flex gap-x-2 flex-wrap justify-between">
        <SpecialHeader title={t("similarProducts.title")} size="large" />
        <ShowAll link={`/`} />
      </header>
      <section className="pb-10 special-grid">
        {products ? (
          products.map((product: any) => (
            // <SingleProduct invalidate={invalidate} key={product.id} product={product} />
            <div>{product.name_ar}</div>
          ))
        ) : (
          <>
            <SingleProductSkeleton />
            <SingleProductSkeleton />
            <SingleProductSkeleton />
            <SingleProductSkeleton />
            <SingleProductSkeleton />
          </>
        )}
      </section>
    </div>
  );
}
