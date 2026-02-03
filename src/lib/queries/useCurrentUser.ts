import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";
import { getUserClient } from "../apis/authClient";
import useAxios from "@/hooks/use-axios";
import { infiniteCacheQueryOptions } from "./queryOptions";

export function useCurrentUser() {
  const Axios = useAxios();

  return useQuery({
    queryKey: queryKeys.currentUser,
    queryFn: () => getUserClient(Axios),
    ...infiniteCacheQueryOptions,
  });
}
