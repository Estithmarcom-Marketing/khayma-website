import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";
import { getUserClient } from "../apis/authClient";
import useAxios from "@/hooks/use-axios";
import { infiniteCacheQueryOptions } from "./queryOptions";
import Cookies from "js-cookie";

export function useCurrentUser() {
  const Axios = useAxios();
  const hasToken = !!Cookies.get("access_token")

  return useQuery({
    queryKey: queryKeys.currentUser,
    queryFn: () => getUserClient(Axios),
    enabled: hasToken,
    ...infiniteCacheQueryOptions,
  });
}
