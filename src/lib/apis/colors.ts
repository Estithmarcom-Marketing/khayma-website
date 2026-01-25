import { AxiosInstance } from "axios";
import { ColorType } from "../types/color";

export async function getColors(axiosInstance: AxiosInstance): Promise<ColorType[]>{
  const res = await axiosInstance.get('/colors');
  return res.data.data.colors
}