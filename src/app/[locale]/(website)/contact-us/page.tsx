import ContactUsClient from "./_components/contact-us-client";
import { Metadata } from "next";
import { getTranslator, Locale } from "@/lib/i18n";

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

export default function ContactUsPage() {
  return (
    <div className="container">
      <ContactUsClient />
    </div>
  );
}
