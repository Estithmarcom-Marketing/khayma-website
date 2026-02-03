import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";
import useAxios from "@/hooks/use-axios";
import { infiniteCacheQueryOptions } from "./queryOptions";
import { getFavouriteItems } from "../apis/favourite";
import { useCurrentUser } from "./useCurrentUser";

export function useUserFavorites() {
  const Axios = useAxios();
  const { data: profile } = useCurrentUser()

  return useQuery({
    queryKey: queryKeys.favorites(),
    queryFn: () => getFavouriteItems(Axios),
    enabled: !!profile,
    ...infiniteCacheQueryOptions,
  });
}
