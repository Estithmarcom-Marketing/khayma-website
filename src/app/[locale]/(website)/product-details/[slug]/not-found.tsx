import { RedirectButton } from "@/components/redirect-button"
import { getTranslator, Locale } from "@/lib/i18n"
import { headers } from "next/headers"

export default async function NotFound() {
  const headersList = await headers()
  const locale = (headersList.get("x-locale") as Locale) || "ar"
  const { t } = getTranslator(locale)
  
  return (
    <div className="flex flex-col items-center justify-center px-4 py-20">
      <h1 className="text-6xl font-bold text-gray-900 mb-4">404</h1>
      <h2 className="text-2xl font-semibold text-gray-700 mb-4">
        {t("notfound.product.title")}
      </h2>
      <p className="text-gray-600 mb-8 text-center max-w-md">
        {t("notfound.product.desc")}
      </p>
      <div className="flex gap-4">
        <RedirectButton
          href="/"
          className="px-6 text-sm py-3 border cursor-pointer border-(--main-color) bg-(--main-color) text-white rounded-full hover:bg-(--main-hover-color) transition-colors"
        >
          {t("notfound.button")}
        </RedirectButton>
        <RedirectButton
          href="/shop"
          className="px-6 text-sm py-3 cursor-pointer border border-(--main-color) text-(--main-color) rounded-full hover:bg-(--main-light-color) transition-colors"
        >
          {t("notfound.product.button")}
        </RedirectButton>
      </div>
    </div>
  )
}