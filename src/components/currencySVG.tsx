"use client";

import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";

export default function CurrencySVG({
  size,
  color,
}: {
  size: number;
  color: "main" | "black" | "white" | "green";
}) {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  return locale === "ar" ? <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      width={size}
      height="24"
      fill="none"
      className={`${color === "main" ? "stroke-(--main-color)" : color === "black" ? "stroke-[#000000]" : color === "green" ? "stroke-green-600" : "stroke-[#FFFFFF]"}`}
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-label={t("currency")}
    >
      <path
        fill="none"
        d="m20 19.5l-5.5 1.2m0-16.7v11.22a1 1 0 0 0 1.242.97L20 15.2M2.978 19.351l5.549-1.363A2 2 0 0 0 10 16V2m10 8L4 13.5"
      />
    </svg> : <span style={{fontSize: size - 3}} className={`${color === "main" ? "text-(--main-color)" : color === "black" ? "text-[#000000]" : color === "green" ? "text-green-600" : "text-[#FFFFFF]"}`}>SAR</span>
}
