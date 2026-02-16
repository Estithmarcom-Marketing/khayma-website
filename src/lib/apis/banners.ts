import { fetcher } from "../fetch-server";
import { BannersType } from "../types/banners";

export async function getBanners(): Promise<BannersType> {
  const res = await fetcher<any>(
    `/home/banners`);
  return res.data.sliders;
}