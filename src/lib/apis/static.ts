import { fetcher } from "../fetch-server"
import { StaticPagesType } from "../types/static-pages"

export async function getPrivacyPolicy(): Promise<StaticPagesType> {
  const res = await fetcher<any>(`/static-pages/privacy-policy`)
  return res.data.page
}
