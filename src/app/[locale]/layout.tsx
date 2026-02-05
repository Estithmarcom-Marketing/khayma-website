import "@/app/globals.css";
import React from "react";
import ClientProviders from "@/components/client-providers";
import { bukra } from "@/fonts/bukra";
import "react-loading-skeleton/dist/skeleton.css";
import NextTopLoader from "nextjs-toploader";

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <body className={bukra.variable} suppressHydrationWarning>
        <NextTopLoader color="#3a94cc" showSpinner={false} />
        <ClientProviders>
          <main>{children}</main>
        </ClientProviders>
      </body>
    </html>
  );
}
