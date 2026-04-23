import ContactUsClient from "./_components/contact-us-client";
import { Metadata } from "next";
import { getTranslator, Locale } from "@/lib/i18n";
import { getSettings } from "@/lib/apis/settings";
import { QueryClient } from "@tanstack/react-query";

type ContactUsPageProps = {
  params: Promise<{ locale: Locale }>;
};

export async function generateMetadata({
  params,
}: ContactUsPageProps): Promise<Metadata> {
  const { locale } = await params;
  const { t } = getTranslator(locale);

  return {
    title: t("meta.contact-us.title"),
    description: t("meta.contact-us.description"),
    keywords: t("meta.contact-us.keywords"),
    openGraph: {
      title: t("meta.contact-us.title"),
      description: t("meta.contact-us.description"),
      type: "website",
      locale: t("locale"),
    },
    twitter: {
      card: "summary_large_image",
      title: t("meta.contact-us.title"),
      description: t("meta.contact-us.description"),
    },
  };
}

export default async function ContactUsPage() {
  const queryClient = new QueryClient();
  const settings = await queryClient.fetchQuery({
    queryKey: ["settings"],
    queryFn: () => getSettings(),
  });

  return (
    <div className="container">
      <ContactUsClient settings={settings} />
    </div>
  );
}
