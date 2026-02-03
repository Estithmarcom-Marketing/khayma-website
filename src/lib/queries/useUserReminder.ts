import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";
import useAxios from "@/hooks/use-axios";
import { infiniteCacheQueryOptions } from "./queryOptions";
import { getProductReminder } from "../apis/product_reminder";

export function useProductReminders() {
  const Axios = useAxios();

  return useQuery({
    queryKey: queryKeys.productReminders(),
    queryFn: () => getProductReminder(Axios),
    ...infiniteCacheQueryOptions,
  });
}
