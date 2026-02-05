import { AxiosInstance } from "axios";
import { FAQType } from "../types/faq";

export async function getFAQClient(
  axiosInstance: AxiosInstance,
): Promise<FAQType[]> {
  const res = await axiosInstance.get(`/home/questions/common`);
  return res.data.data.questions;
}
