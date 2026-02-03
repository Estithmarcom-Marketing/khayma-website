import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";
import useAxios from "@/hooks/use-axios";
import { infiniteCacheQueryOptions } from "./queryOptions";
import { getProductReminder } from "../apis/product_reminder";
import { useCurrentUser } from "./useCurrentUser";

export function useProductReminders() {
  const Axios = useAxios();
  const { data: profile } = useCurrentUser()

  return useQuery({
    queryKey: queryKeys.productReminders(),
    queryFn: () => getProductReminder(Axios),
    enabled: !!profile,
    ...infiniteCacheQueryOptions,
  });
}
