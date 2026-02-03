import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";
import useAxios from "@/hooks/use-axios";
import { infiniteCacheQueryOptions } from "./queryOptions";
import { getFavouriteItems } from "../apis/favourite";

export function useUserFavorites() {
  const Axios = useAxios();

  return useQuery({
    queryKey: queryKeys.favorites(),
    queryFn: () => getFavouriteItems(Axios),
    ...infiniteCacheQueryOptions,
  });
}
