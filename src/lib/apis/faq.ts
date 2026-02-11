import { fetcher } from "../fetch-server";
import { FAQType } from "../types/faq";

export async function getFAQ(): Promise<FAQType[]> {
  const res = await fetcher<any>("/home/questions/common", {
    next: {
      revalidate: 60,
      tags: ["common-questions"],
    },
  });
  return res.data.questions;
}
