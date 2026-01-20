import "@/app/globals.css"
import React from "react"
import { bukra } from "@/fonts/bukra"
import NextTopLoader from 'nextjs-toploader';

interface LocaleLayoutProps {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body suppressHydrationWarning className={bukra.variable}>
        <NextTopLoader color="#F87317" showSpinner={false} />
        {children}
      </body>
    </html>
  )
}
