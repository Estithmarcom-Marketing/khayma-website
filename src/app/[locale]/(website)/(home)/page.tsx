import { getTranslator } from "@/lib/i18n"
import { LocaleType } from "@/lib/types/locale"
import BannersSwiper from "./_components/banners-swiper"
import CategoriesMarquee from "./_components/categories-marquee"
import OffersBanners from "./_components/offers-banner"

interface HomePageProps {
  params: Promise<{ locale: LocaleType }>
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  const { t } = getTranslator(locale)

  return (
    <div className="container mt-5! space-y-10">
      <section>
        <BannersSwiper />
      </section>

      <section className="">
        <CategoriesMarquee />
      </section>

      <section className="">
        <OffersBanners />
      </section>
    </div>
  )
}
