import "@/app/globals.css"
import React from "react"
import ClientProviders from "@/components/client-providers"
import { bukra } from "@/fonts/bukra"
import { ClientLayoutHome } from "./(website)/_components/client-layout"
import NextTopLoader from "nextjs-toploader"
import NavBar from "./(website)/_components/nav-bar"
import Footer from "./(website)/_components/footer"

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode
  params: Promise<{ locale: string }>
}) {
  const { locale } = await params

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className={bukra.variable} suppressHydrationWarning>
        <NextTopLoader color="#F87317" showSpinner={false} />
        <ClientProviders>{children}</ClientProviders>
      </body>
    </html>
  )
}
