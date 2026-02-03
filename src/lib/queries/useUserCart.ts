import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";
import useAxios from "@/hooks/use-axios";
import { infiniteCacheQueryOptions } from "./queryOptions";
import { getCartItems } from "../apis/cart";

export function useUserCart() {
  const Axios = useAxios();

  return useQuery({
    queryKey: queryKeys.cart(),
    queryFn: () => getCartItems(Axios),
    ...infiniteCacheQueryOptions,
  });
}
