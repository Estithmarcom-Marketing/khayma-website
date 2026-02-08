import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "./queryKeys";
import useAxios from "@/hooks/use-axios";
import { infiniteCacheQueryOptions } from "./queryOptions";
import { useCurrentUser } from "./useCurrentUser";
import { getNotifications } from "../apis/notificationsClient";

export function useUserNotifications() {
  const Axios = useAxios();
  const { data: profile } = useCurrentUser()

  return useQuery({
    queryKey: queryKeys.notifications(),
    queryFn: () => getNotifications(Axios),
    enabled: !!profile,
    ...infiniteCacheQueryOptions,
  });
}
