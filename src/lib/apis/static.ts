import { fetcher } from "../fetch-server";
import { StaticPagesType } from "../types/static-pages";

export async function getStaticPages(): Promise<StaticPagesType[]> {
  const res = await fetcher<any>(`/static-pages`);
  return res.data.pages;
}

export async function getStaticPage(slug: string): Promise<StaticPagesType | null> {
  try {
    const res = await fetcher<any>(`/static-pages/${slug}`);
    return res.data?.page || null;
  } catch (error) {
    return null;
  }
}
