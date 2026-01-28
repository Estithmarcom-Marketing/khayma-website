import { RedirectButton } from "@/components/redirect-button"
import { getTranslator, Locale } from "@/lib/i18n"
import { headers } from "next/headers"
import Link from "next/link"

export default async function NotFound() {
  const headersList = await headers()
  const locale = (headersList.get("x-locale") as Locale) || "ar"

  const { t } = getTranslator(locale)
  return (
    <div className="flex flex-col items-center justify-center px-4 py-20 min-h-screen">
      <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        {t("notfound.title")}
      </h2>
      <p className="text-gray-600 mb-8 text-center max-w-md">
        {t("notfound.desc")}
      </p>
      <div className="flex gap-4">
        <RedirectButton
          href="/"
          className="px-6 py-3 cursor-pointer bg-(--main-color) text-white rounded-lg hover:bg-(--main-hover-color) transition-colors"
        >
          {t("notfound.button")}
        </RedirectButton>
      </div>
    </div>
  )
}