import TentDetailingClient from "./_components/tent-detailing-client";
import { Metadata } from "next";
import { getTranslator, Locale } from "@/lib/i18n";

type CustomizePageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: CustomizePageProps): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslator(locale);

  return {
    title: t("meta.customize.title"),
    description: t("meta.customize.description"),
    keywords: t("meta.customize.keywords"),
    openGraph: {
      title: t("meta.customize.title"),
      description: t("meta.customize.description"),
      type: "website",
      locale: t("locale"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("meta.customize.title"),
      description: t("meta.customize.description"),
    },
  };
}


export default function TentDetailingPage() {
  return (
    <div className="container">
      <TentDetailingClient />
    </div>
  );
}
