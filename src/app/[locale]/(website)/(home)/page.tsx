import { getTranslator } from "@/lib/i18n"
import { LocaleType } from "@/lib/types/locale"

interface HomePageProps {
  params: Promise<{ locale: LocaleType }>
}

export default async function HomePage({ params }: HomePageProps) {
  const { locale } = await params
  const { t } = getTranslator(locale)

  return (
    <div>
      this is home page
    </div>
  )
}