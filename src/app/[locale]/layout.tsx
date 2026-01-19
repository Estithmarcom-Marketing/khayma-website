import "@/app/globals.css"
import React from "react"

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
    <html lang={locale}>
      <body className={`font-sans antialiased`}>
        {children}
      </body>
    </html>
  )
}
