import MyOrdersClient from "./_components/orders-client";
import { Metadata } from "next";
import { getTranslator, Locale } from "@/lib/i18n";

type OrdersPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: OrdersPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslator(locale);

  return {
    title: t("meta.orders.title"),
    description: t("meta.orders.description"),
    keywords: t("meta.orders.keywords"),
    openGraph: {
      title: t("meta.orders.title"),
      description: t("meta.orders.description"),
      type: "website",
      locale: t("locale"),
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default function MyOrdersPage() {
  return (
    <div className="container">
      <MyOrdersClient />
    </div>
  );
}
