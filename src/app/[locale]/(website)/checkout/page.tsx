import { Metadata } from "next";
import CheckoutClient from "./_components/checkout-client";
import { getTranslator, Locale } from "@/lib/i18n";

type CheckoutPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: CheckoutPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslator(locale);

  return {
    title: t("meta.checkout.title"),
    description: t("meta.checkout.description"),
    keywords: t("meta.checkout.keywords"),
    openGraph: {
      title: t("meta.checkout.title"),
      description: t("meta.checkout.description"),
      type: "website",
      locale: t("locale"),
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function CartPage() {
  return (
    <div className="container">
      <CheckoutClient />
    </div>
  );
}
