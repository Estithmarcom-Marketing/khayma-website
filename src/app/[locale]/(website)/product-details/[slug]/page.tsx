import { getSingleProduct } from "@/lib/apis/products";
import ProductDetailsClient from "./_components/product-details-client";
import { Metadata } from "next";
import { getTranslator, Locale } from "@/lib/i18n";
import { RenderElementLocale } from "@/helper/render-element-locale";
import { notFound } from "next/navigation";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";

type ProductDetailsPageProps = {
  params: Promise<{ slug: string; locale: Locale }>;
};

export async function generateMetadata({
  params,
}: ProductDetailsPageProps): Promise<Metadata> {
  const { slug, locale } = await params;
  const product = await getSingleProduct(slug);
  const { t } = getTranslator(locale);
  const title = `${RenderElementLocale("meta_title", locale, product)} | ${t("website")}`;
  const description = RenderElementLocale("meta_description", locale, product);
  const name = RenderElementLocale("name", locale, product);
  const firstImage = product?.images[0]?.url;

  return {
    title,
    description,
    openGraph: {
      title,
      description,
      type: "website",
      locale: t("locale"),
      images: firstImage
        ? [
            {
              url: firstImage,
              alt: name,
            },
          ]
        : [],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: firstImage ? [firstImage] : [],
    },
  };
}

export default async function ProductDetailsPage({
  params,
}: ProductDetailsPageProps) {
  const { slug } = await params;

  const queryClient = new QueryClient();

  const product = await queryClient.fetchQuery({
    queryKey: ["product", slug],
    queryFn: () => getSingleProduct(slug),
  });

  if (!product) {
    notFound();
  }

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="container">
        <ProductDetailsClient product={product} />
      </div>
    </HydrationBoundary>
  );
}
