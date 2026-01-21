import { cookies } from "next/headers"

type FetcherOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH"
  body?: any
  headers?: HeadersInit
  cache?: RequestCache
  revalidate?: number
  tags?: string[]
}

const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL!

export async function fetcher<T>(
  endpoint: string,
  options: FetcherOptions = {}
): Promise<T> {
  const {
    method = "GET",
    body,
    headers: customHeaders,
    cache = "force-cache",
    revalidate,
    tags,
  } = options

  const cookieStore = await cookies()
  const token = cookieStore.get("token")?.value

  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    body: body ? JSON.stringify(body) : undefined,
    headers: {
      "Content-Type": "application/json",
      "x-language": cookieStore.get("alkhimah_lang")?.value || "ar",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...customHeaders,
    },
    cache,
    ...(revalidate !== undefined && {
      next: { revalidate, tags },
    }),
  })

  if (!res.ok) {
    const error = await res.json().catch(() => ({}))
    throw new Error(error.message || "Something went wrong")
  }

  return res.json()
}
