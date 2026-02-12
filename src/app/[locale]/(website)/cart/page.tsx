import { getTranslator, Locale } from "@/lib/i18n";
import CartClient from "./_components/cart-client";
import { Metadata } from "next";

type CartPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: CartPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslator(locale);

  return {
    title: t("meta.cart.title"),
    description: t("meta.cart.description"),
    keywords: t("meta.cart.keywords"),
    openGraph: {
      title: t("meta.cart.title"),
      description: t("meta.cart.description"),
      type: "website",
      locale: t("locale"),
    },
  };
}

export default function CartPage() {
  return (
    <div className="container">
      <CartClient />
    </div>
  );
}
