"use client";

import axios from "axios";
import { usePathname } from "next/navigation";
import { useMemo } from "react";

export default function useAxios() {
  const pathname = usePathname();
  const locale = pathname?.split("/")[1] || "ar";

  const instance = useMemo(() => {
    const axiosInstance = axios.create({
      baseURL: process.env.NEXT_PUBLIC_BASE_URL,
      headers: {
        "Accept-Language": locale,
        "Content-Type": "application/json",
      },
      withCredentials: true,
    });

    axiosInstance.interceptors.response.use(
      (response) => response,
      (error) => {
        if (error.response?.status === 401) {
          //redirect to login (will do it later)
        }
        return Promise.reject(error);
      }
    );

    return axiosInstance;
  }, [locale]);

  return instance;
}
