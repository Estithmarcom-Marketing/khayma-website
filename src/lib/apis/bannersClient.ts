import { AxiosInstance } from "axios"
import { BannersType } from "../types/banners"

export async function getBannersClient(
  axiosInstance: AxiosInstance
): Promise<BannersType> {
  const res = await axiosInstance.get(`/home/banners`)
  return res.data.data.sliders
}