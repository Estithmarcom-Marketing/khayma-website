import { getTranslator, Locale } from "@/lib/i18n";
import BannersSwiper from "./_components/banners-swiper";
import CategoriesMarquee from "./_components/categories-marquee";
import OffersBanners from "./_components/offers-banner";
import MostSaled from "./_components/most-saled";
import RecentlyListed from "./_components/recently-listed";
import TabbyBanner from "./_components/tabby-banner";
import FeaturedProducts from "./_components/featured-products";
import PakistanBanners from "./_components/pakistan-banners";
import SuggestedProducts from "./_components/suggested-products";
import DeliveryBanner from "./_components/delivery-banner";
import HomeReviews from "./_components/home-reviews";
import FAQ from "./_components/faq";
import { getFAQ } from "@/lib/apis/faq";
import { getHomeReviews } from "@/lib/apis/reviews";
import { Metadata } from "next";
import { getCategories } from "@/lib/apis/category";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import {
  getFeaturedProducts,
  getMostOrderedProducts,
  getRecentProducts,
  getSuggestedProducts,
} from "@/lib/apis/products";
import { getBanners } from "@/lib/apis/banners";

interface HomePageProps {
  params: Promise<{ locale: Locale }>;
}

export async function generateMetadata({
  params,
}: HomePageProps): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslator(locale);

  return {
    title: t("meta.home.title"),
    description: t("meta.home.description"),
    keywords: t("meta.home.keywords"),
    openGraph: {
      title: t("meta.home.title"),
      description: t("meta.home.description"),
      type: "website",
      locale: t("locale"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("meta.home.title"),
      description: t("meta.home.description"),
    },
  };
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params;
  const { t } = getTranslator(locale);

  const queryClient = new QueryClient();

  await Promise.all([
    queryClient.prefetchQuery({
      queryKey: ["banners"],
      queryFn: () => getBanners(),
    }),
    queryClient.prefetchQuery({
      queryKey: ["categories"],
      queryFn: () => getCategories(),
    }),
    queryClient.prefetchQuery({
      queryKey: ["recent-products"],
      queryFn: () => getRecentProducts(),
    }),
    queryClient.prefetchQuery({
      queryKey: ["most-ordered-products"],
      queryFn: () => getMostOrderedProducts(),
    }),
    queryClient.prefetchQuery({
      queryKey: ["featured-products"],
      queryFn: () => getFeaturedProducts(),
    }),
    queryClient.prefetchQuery({
      queryKey: ["faq"],
      queryFn: () => getFAQ(),
    }),
    queryClient.prefetchQuery({
      queryKey: ["suggested-products"],
      queryFn: () => getSuggestedProducts(),
    }),
    queryClient.prefetchQuery({
      queryKey: ["home-reviews"],
      queryFn: () => getHomeReviews(),
    }),
  ]);

  return (
    <HydrationBoundary state={dehydrate(queryClient)}>
      <div className="container mt-5! space-y-10">
        <section>
          <BannersSwiper />
        </section>

        <section>
          <CategoriesMarquee />
        </section>

        <section>
          <OffersBanners />
        </section>

        <section>
          <MostSaled />
        </section>

        <section>
          <RecentlyListed />
        </section>

        <section>
          <TabbyBanner />
        </section>

        <section>
          <SuggestedProducts />
        </section>

        <section>
          <PakistanBanners />
        </section>

        <section>
          <FeaturedProducts />
        </section>

        <section>
          <DeliveryBanner />
        </section>

        <section>
          <HomeReviews />
        </section>

        <section>
          <FAQ />
        </section>
      </div>
    </HydrationBoundary>
  );
}
