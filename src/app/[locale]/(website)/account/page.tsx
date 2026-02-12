import { getTranslator, Locale } from "@/lib/i18n";
import AccountClient from "./_components/account-client";
import { Metadata } from "next";

type AccountPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: AccountPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslator(locale);

  return {
    title: t("meta.account.title"),
    description: t("meta.account.description"),
    keywords: t("meta.account.keywords"),
    openGraph: {
      title: t("meta.account.title"),
      description: t("meta.account.description"),
      type: "website",
      locale: t("locale"),
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}


export default function ShopPage(){
  return(
    <div className="container">
      <AccountClient />
    </div>
  )
}