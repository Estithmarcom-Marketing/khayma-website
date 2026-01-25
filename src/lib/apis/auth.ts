import { cookies } from "next/headers"
import { UserType } from "../types/user"

export async function getUserServer(): Promise<UserType | null> {
  const cookieStore = cookies()

  const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_URL}/profile`, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
    cache: "no-store",
  })

  if (!res.ok) {
    return null
  }

  const json = await res.json()
  return json.data.user as UserType
}