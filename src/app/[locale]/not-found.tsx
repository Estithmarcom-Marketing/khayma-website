import { RedirectButton } from "@/components/redirect-button"
import { getTranslator, Locale } from "@/lib/i18n"
import { Compass, TentTree } from "lucide-react"
import { headers } from "next/headers"
import Link from "next/link"

export default async function NotFound() {
  const headersList = await headers()
  const locale = (headersList.get("x-locale") as Locale) || "ar"

  const { t } = getTranslator(locale)
  return (
    <div className="flex flex-col bg-(--main-more-light-color) items-center relative justify-center px-4 py-20 min-h-screen">
      <div className="absolute end-[70%] top-[20%]">
        <TentTree className="text-(--main-light-color)" size={100} />
      </div>
      <div className="absolute start-[70%] bottom-[20%]">
        <Compass className="text-(--main-light-color)" size={80} />
      </div>
      <div className="relative z-10 flex flex-col items-center justify-center px-4 py-20">
        <h1 className="text-8xl sm:text-9xl font-bold text-(--main-color) mb-4">404</h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          {t("notfound.title")}
        </h2>
        <p className="text-gray-600 mb-8 text-center max-w-md">
          {t("notfound.desc")}
        </p>
        <div className="flex gap-4">
          <RedirectButton
            href="/"
            className="px-6 text-sm py-3 rounded-full cursor-pointer bg-(--main-color) text-white hover:bg-(--main-hover-color) transition-colors"
          >
            {t("notfound.button")}
          </RedirectButton>
        </div>
      </div>
    </div>
  )
}
