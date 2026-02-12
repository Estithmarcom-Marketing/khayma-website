import WishlistClient from "./_components/wishlist-client";
import { Metadata } from "next";
import { getTranslator, Locale } from "@/lib/i18n";

type FavoritesPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: FavoritesPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslator(locale);

  return {
    title: t("meta.favorites.title"),
    description: t("meta.favorites.description"),
    keywords: t("meta.favorites.keywords"),
    openGraph: {
      title: t("meta.favorites.title"),
      description: t("meta.favorites.description"),
      type: "website",
      locale: t("locale"),
    },
  };
}


export default function WishlistPage() {
  return (
    <div className="container">
      <WishlistClient />
    </div>
  );
}
