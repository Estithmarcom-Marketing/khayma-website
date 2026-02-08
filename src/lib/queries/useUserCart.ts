import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";
import useAxios from "@/hooks/use-axios";
import { infiniteCacheQueryOptions } from "./queryOptions";
import { getCartItems } from "../apis/cartClient";
import { useCurrentUser } from "./useCurrentUser";

export function useUserCart() {
  const Axios = useAxios();
  const { data: profile } = useCurrentUser();

  return useQuery({
    queryKey: queryKeys.cart(),
    queryFn: () => getCartItems(Axios),
    enabled: !!profile,
    ...infiniteCacheQueryOptions,
  });
}
