import { AxiosInstance } from "axios";
import { BrandType } from "../types/brand";

export async function getBrands(axiosInstance: AxiosInstance): Promise<BrandType[]>{
  const res = await axiosInstance.get('/brands');
  return res.data.data.brands
}