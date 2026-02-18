import { AxiosInstance } from "axios";
import { FavoriteRes } from "../types/favourite";

export async function getFavouriteItems(
  axiosInstance: AxiosInstance,
  page: number = 1
): Promise<FavoriteRes> {
  const res = await axiosInstance.get(`/favourites?page=${page}`);
  return res.data.data;
}

export async function addFavouriteItem(
  axiosInstance: AxiosInstance,
  id: number
): Promise<void> {
  return await axiosInstance.post(`/favourites/products/${id}`);
}

export async function removeFavouriteItem(
  axiosInstance: AxiosInstance,
  id: number
): Promise<void> {
  return await axiosInstance.delete(`/favourites/products/${id}`);
}
