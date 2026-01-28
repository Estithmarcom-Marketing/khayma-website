import "server-only"

import { cookies } from "next/headers"

type FetcherOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH"
  body?: any
  headers?: HeadersInit
  cache?: RequestCache
  revalidate?: number
  tags?: string[]
  next?: {
    revalidate?: number | false
    tags?: string[]
  }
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
      "Accept-Language": cookieStore.get("alkhimah_lang")?.value === "en" ? "en" : "ar",
      ...(token && { Authorization: `Bearer ${token}` }),
      ...customHeaders,
    },
    cache,
    ...(revalidate !== undefined && {
      next: { revalidate, tags },
    }),
  })


  return res.json()
}
