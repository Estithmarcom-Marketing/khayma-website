import { getTranslator } from "@/lib/i18n"
import { LocaleType } from "@/lib/types/locale"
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

interface HomePageProps {
  params: Promise<{ locale: LocaleType }>
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  const { t } = getTranslator(locale)

  return (
    <div className="container mt-5! space-y-10 min-h-2000">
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
  )
}
