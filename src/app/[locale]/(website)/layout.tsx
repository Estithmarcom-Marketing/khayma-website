import "@/app/globals.css";
import React from "react";
import { ClientLayoutHome } from "./_components/client-layout";
import NavBar from "./_components/nav-bar";
import Footer from "./_components/footer";
import {
  dehydrate,
  HydrationBoundary,
  QueryClient,
} from "@tanstack/react-query";
import { getProfileServer } from "@/lib/apis/auth";
import { queryKeys } from "@/lib/queries/queryKeys";
import ScrollToTopButton from "@/components/scroll-to-top.button";
import { getStaticPages } from "@/lib/apis/static";
import { getSettings } from "@/lib/apis/settings";

export default async function LocaleLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const queryClient = new QueryClient();

  await queryClient.prefetchQuery({
    queryKey: queryKeys.currentUser,
    queryFn: () => getProfileServer(),
  });

  const pages = await queryClient.fetchQuery({
    queryKey: ["static-pages"],
    queryFn: () => getStaticPages(),
  });

  const settings = await queryClient.fetchQuery({
    queryKey: ["settings"],
    queryFn: () => getSettings(),
  });

  return (
    <ClientLayoutHome>
      <HydrationBoundary state={dehydrate(queryClient)}>
        <div className="min-h-screen flex flex-col">
          <NavBar settings={settings} />
          <div className="pb-10 flex-1">{children}</div>
          <Footer settings={settings} staticPages={pages} />
        </div>
        <ScrollToTopButton />
      </HydrationBoundary>
    </ClientLayoutHome>
  );
}
