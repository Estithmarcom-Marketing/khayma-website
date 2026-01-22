"use client"

type FetcherOptions = {
  method?: "GET" | "POST" | "PUT" | "DELETE" | "PATCH"
  body?: any
  headers?: HeadersInit
}

const API_BASE_URL = process.env.NEXT_PUBLIC_BASE_URL!

export async function fetcherClient<T>(
  endpoint: string,
  options: FetcherOptions = {}
): Promise<T> {
  const { method = "GET", body, headers: customHeaders } = options

  const res = await fetch(`${API_BASE_URL}${endpoint}`, {
    method,
    body: body ? JSON.stringify(body) : undefined,
    headers: {
      "Content-Type": "application/json",
      ...customHeaders,
    },
    credentials: "include",
  })

  return res.json()
}