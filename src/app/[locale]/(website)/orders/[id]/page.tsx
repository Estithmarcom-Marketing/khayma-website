import { getSingleOrderServer } from "@/lib/apis/order";
import SingleOrderClient from "./_components/single-order-client";
import { notFound, redirect } from "next/navigation";
import { Metadata } from "next";
import { getTranslator, Locale } from "@/lib/i18n";
import { QueryClient } from "@tanstack/react-query";

type OrderPageProps = {
  params: Promise<{
    locale: Locale;
    id: string;
  }>;
};

export async function generateMetadata({
  params,
}: OrderPageProps): Promise<Metadata> {
  const { locale, id } = await params;
  const { t } = getTranslator(locale);

  return {
    title: t("meta.order.title").replace("{id}", id),
    description: t("meta.order.description").replace("{id}", id),
    keywords: t("meta.order.keywords"),
    openGraph: {
      title: t("meta.order.title").replace("{id}", id),
      description: t("meta.order.description").replace("{id}", id),
      type: "website",
      locale: t("locale"),
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function SingleOrderPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const queryClient = new QueryClient();

  const order = await queryClient.fetchQuery({
    queryKey: ["order", id],
    queryFn: () => getSingleOrderServer(id),
  });

  if (!order) {
    notFound()
  }
  return (
    <div className="container">
      <SingleOrderClient serverOrder={order} />
    </div>
  );
}
