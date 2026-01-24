import { getTranslator, Locale } from "@/lib/i18n"
import BannersSwiper from "./_components/banners-swiper"
import CategoriesMarquee from "./_components/categories-marquee"
import OffersBanners from "./_components/offers-banner"
import MostSaled from "./_components/most-saled"
import RecentlyListed from "./_components/recently-listed"
import TabbyBanner from "./_components/tabby-banner"
import FeaturedProducts from "./_components/featured-products"
import PakistanBanners from "./_components/pakistan-banners"
import SuggestedProducts from "./_components/suggested-products"
import DeliveryBanner from "./_components/delivery-banner"
import HomeReviews from "./_components/home-reviews"
import FAQ from "./_components/faq"
import { getFeaturedProducts, getMostOrderedProducts, getRecentProducts } from "@/lib/apis/products"
import { getFAQ } from "@/lib/apis/faq"
import Link from "next/link"
import Image from "next/image"
import swiper2 from "@/assets/swiper2.jpg"

interface HomePageProps {
  params: Promise<{ locale: Locale }>
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  const { t } = getTranslator(locale)

  const [recent, mostOrdered, featured, faq] = await Promise.all([
    getRecentProducts(),
    getMostOrderedProducts(),
    getFeaturedProducts(),
    getFAQ(),
  ])

  return (
    <div className="container mt-5! space-y-10">
      <section>
        <BannersSwiper />
        {/* <div>
          <Link
            href="/shop"
            className="relative block"
          >
            <img
              src={swiper2.src}
              className="object-cover"
              alt={t("swiper.img2")}
            />
          </Link>
        </div> */}
      </section>

      <section>
        <CategoriesMarquee />
      </section>

      <section>
        <OffersBanners />
      </section>

      <section>
        <MostSaled products={mostOrdered} />
      </section>

      <section>
        <RecentlyListed products={recent} />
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
        <FeaturedProducts products={featured} />
      </section>

      <section>
        <DeliveryBanner />
      </section>

      <section>
        <HomeReviews />
      </section>

      <section>
        <FAQ faq={faq} />
      </section>
    </div>
  )
}
