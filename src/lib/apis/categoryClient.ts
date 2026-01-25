import { AxiosInstance } from "axios";
import { CategoryType } from "../types/category";

export async function getCategories(axiosInstance: AxiosInstance): Promise<CategoryType[]>{
  const res =  await axiosInstance.get('/categories');
  return res.data.data.categories
}