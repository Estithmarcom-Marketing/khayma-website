import { fetcher } from "../fetch-server"

export async function getFAQ(){
  const res = await fetcher<any>("/home/common-questions", {
    revalidate: 60,
    tags: ["common-questions"],
  })
  return res.data.products
}