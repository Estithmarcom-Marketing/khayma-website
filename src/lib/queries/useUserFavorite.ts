import { useInfiniteQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";
import useAxios from "@/hooks/use-axios";
import { getFavouriteItems } from "../apis/favourite";
import { useCurrentUser } from "./useCurrentUser";
import { FavoriteRes } from "../types/favourite";

export function useUserFavorites() {
  const Axios = useAxios();
  const { data: profile } = useCurrentUser();

  return useInfiniteQuery<FavoriteRes>({
    queryKey: queryKeys.favorites(),
    queryFn: ({ pageParam }) => getFavouriteItems(Axios, pageParam as number),
    initialPageParam: 1,
    getNextPageParam: (lastPage: FavoriteRes) => {
      const { current_page, last_page } = lastPage.meta;
      return current_page < last_page ? current_page + 1 : undefined;
    },
    enabled: !!profile,
  });
}