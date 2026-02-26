"use client";

import Image from "next/image";
import fail from "@/assets/payment/fail.png";
import { useLocale } from "@/hooks/use-locale";
import { getTranslator } from "@/lib/i18n";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

export default function CheckoutFailClient() {
  const locale = useLocale();
  const { t } = getTranslator(locale);
  const router = useRouter();
  const [countdown, setCountdown] = useState(5);

  useEffect(() => {
    window.history.pushState(null, "", window.location.href);

    const handlePopState = () => {
      router.replace("/");
    };

    window.addEventListener("popstate", handlePopState);
    return () => window.removeEventListener("popstate", handlePopState);
  }, []);

  useEffect(() => {
    if (countdown === 0) {
      router.replace(`/`);
      return;
    }

    const timer = setTimeout(() => {
      setCountdown((prev) => prev - 1);
    }, 1000);

    return () => clearTimeout(timer);
  }, [countdown, router]);

  return (
    <div className="py-20 flex flex-col items-center">
      <div className="relative w-32 h-32">
        <Image
          src={fail}
          alt={locale === "ar" ? "الفشل" : "Failed"}
          fill
        />
      </div>
      <div className="mt-6 text-center">
        <h1 className="text-2xl font-bold">{t("checkout.fail")}</h1>
        <p className="text-sm mt-4 text-gray-500">
          {t("checkout.failed.description")}
        </p>
        <p className="text-sm mt-20 text-gray-400">
          {locale === "ar"
            ? `سيتم تحويلك خلال ${countdown} ثوانٍ...`
            : `Redirecting in ${countdown}s...`}
        </p>
      </div>
    </div>
  );
}