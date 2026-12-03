import { LanguageSelector } from "@/components/language-selector";
import { getTranslator, Locale } from "@/lib/i18n";
import Image from "next/image";
import Link from "next/link";
import { getStaticPages } from "@/lib/apis/static";
import { getSettings } from "@/lib/apis/settings";
import { RenderElementLocale } from "@/helper/render-element-locale";
import React from "react";

interface LocaleLayoutProps {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}

function isValidLocale(locale: string): locale is Locale {
  return locale === "ar" || locale === "en";
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale: rawLocale } = await params;
  const locale: Locale = isValidLocale(rawLocale) ? rawLocale : "ar";
  const { t } = getTranslator(locale);
  const [pages, settings] = await Promise.all([
    getStaticPages(),
    getSettings(),
  ]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center gap-8 p-4">
      <div className="flex flex-col w-80 items-center gap-4">
        <Image
          src={settings.image}
          loading="eager"
          alt="alkimah logo"
          width={110}
          height={100}
        />
        <div className="p-2 bg-[#767575]">
          <h1 className="font-bold bg-white py-2 px-20">{t("login.title")}</h1>
        </div>

        {children}

        <ul className="flex gap-2 justify-center items-center flex-wrap">
          {pages.map((page, index) => (
            <React.Fragment key={page.id}>
              {index > 0 && <li className="text-[10px] text-[#666]">|</li>}
              <li>
                <Link
                  className="text-[10px] text-[#666] hover:underline"
                  href={`/pages/${RenderElementLocale("slug", locale, page)}`}
                >
                  {RenderElementLocale("title", locale, page)}
                </Link>
              </li>
            </React.Fragment>
          ))}
          {pages.length > 0 && <li className="text-[10px] text-[#666]">|</li>}
          <li>
            <Link
              className="text-[10px] text-[#666] hover:underline"
              href="/contact-us"
            >
              {t("contact-us.title")}
            </Link>
          </li>
          <li className="text-[10px] text-[#666]">|</li>
          <li>
            <Link
              className="text-[10px] text-[#666] hover:underline"
              href="/help"
            >
              {t("footer.help")}
            </Link>
          </li>
        </ul>
        <LanguageSelector />
      </div>
    </div>
  );
}
