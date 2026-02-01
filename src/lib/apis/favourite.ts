import { AxiosInstance } from "axios";
import { CartItemType } from "../types/cart";
import { FavoriteType } from "../types/favourite";

export async function getFavouriteItems(
  axiosInstance: AxiosInstance,
): Promise<FavoriteType[]> {
  const res = await axiosInstance.get("/favourites");
  return res.data.data.favourites;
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
