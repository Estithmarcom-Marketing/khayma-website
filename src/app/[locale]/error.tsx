"use client"

import { RedirectButton } from "@/components/redirect-button"
import { useLocale } from "@/hooks/use-locale"
import { getTranslator, Locale } from "@/lib/i18n"
import { Compass, RotateCcw, TentTree, Wrench } from "lucide-react"

export default function GlobalError({ reset }: { reset: () => void }) {
  const locale = useLocale()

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
        <h1 className="text-8xl sm:text-9xl font-bold text-(--main-color) mb-4">
          500
        </h1>
        <h2 className="text-2xl font-semibold text-gray-700 mb-4">
          {t("error.title")}
        </h2>
        <p className="text-gray-600 mb-8 text-center max-w-md">
          {t("error.desc")}
        </p>
        <p className="mb-8 flex text-sm text-(--main-color) font-bold gap-2 items-center p-3 rounded-md bg-(--main-light-color)">
          <Wrench size={18} />
          <span>{t("error.note")}</span>
        </p>
        <div className="flex gap-4 flex-col md:flex-row">
          <button
            onClick={() => reset()}
            className="px-6 text-sm flex gap-4 items-center py-3 rounded-full border border-(--main-color) cursor-pointer bg-(--main-color) text-white hover:bg-(--main-hover-color) transition-colors"
          >
            <RotateCcw size={20} />
            {t("error.button")}
          </button>
          <RedirectButton
            href="/"
            className="px-6 text-sm py-3 cursor-pointer border border-(--main-color) text-(--main-color) rounded-full hover:bg-(--main-light-color) transition-colors"
          >
            {t("notfound.button")}
          </RedirectButton>
        </div>
      </div>
    </div>
  )
}
