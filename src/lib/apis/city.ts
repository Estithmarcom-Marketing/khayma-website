import { AxiosInstance } from "axios";
import { cityType } from "../types/city";

export async function getCities(axiosInstance: AxiosInstance): Promise<cityType[]>{
  const res = await axiosInstance.get('/cities');
  return res.data.data.cities
}