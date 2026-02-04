import { UserType } from "../types/user"
import { fetcher } from "../fetch-server"

export async function getProfileServer(): Promise<UserType[]> {
  const res = await fetcher<any>("/profile")
  return res.data.user
}