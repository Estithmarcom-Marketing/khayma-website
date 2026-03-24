import "@/app/globals.css";
import React from "react";
import ClientProviders from "@/components/client-providers";
import { bukra } from "@/fonts/bukra";
import "react-loading-skeleton/dist/skeleton.css";
import NextTopLoader from "nextjs-toploader";
import { Metadata } from "next";

const siteName = {
  ar: "الخيمة",
  en: "Alkhimah",
};

export async function generateMetadata({
  params,
}: {
  params: Promise<{ locale: string }>;
}): Promise<Metadata> {
  const { locale } = await params;
  const name = locale === "ar" ? siteName.ar : siteName.en;

  return {
    title: {
      default: name,
      template: `%s | ${name}`,
    },
    applicationName: name,
    openGraph: {
      siteName: name,
    },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  const name = locale === "ar" ? siteName.ar : siteName.en;

  return (
    <html lang={locale} dir={locale === "ar" ? "rtl" : "ltr"}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "WebSite",
              name: name,
              url: "https://alkhimah.com",
            }),
          }}
        />
      </head>
      <body className={bukra.variable} suppressHydrationWarning>
        <NextTopLoader color="#3a94cc" showSpinner={false} />
        <ClientProviders>
          <main>{children}</main>
        </ClientProviders>
      </body>
    </html>
  );
}