import { QueryClient } from "@tanstack/react-query";
import { getStaticPage } from "@/lib/apis/static";
import StaticPageClient from "./_components/static-page-client";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function StaticPage({ params }: Props) {
  const { slug } = await params;

  const queryClient = new QueryClient();

  const page = await queryClient.fetchQuery({
    queryKey: ["static", slug],
    queryFn: () => getStaticPage(slug),
  });

  if(!page){
    notFound()
  }

  return (
    <>
      <StaticPageClient page={page} />
    </>
  );
}
