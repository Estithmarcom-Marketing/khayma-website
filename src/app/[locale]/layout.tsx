import "@/app/globals.css"
import React from "react"
import { bukra } from "@/fonts/bukra"
import NextTopLoader from 'nextjs-toploader'
import ClientProviders from "@/components/client-providers"
import "react-loading-skeleton/dist/skeleton.css"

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
        <ClientProviders>
          <NextTopLoader color="#F87317" showSpinner={false} />
          {children}
        </ClientProviders>
      </body>
    </html>
  )
}