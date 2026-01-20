import { getTranslator } from "@/lib/i18n"
import { LocaleType } from "@/lib/types/locale"
import BannersSwiper from "./_components/banners-swiper"

interface HomePageProps {
  params: Promise<{ locale: LocaleType }>
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  const { t } = getTranslator(locale)

  return (
    <div className="container mt-5!">
      <BannersSwiper />
    </div>
  )
}