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
        "x-language": locale,
        "Content-Type": "application/json",
      },
      // withCredentials: true,
    });

    axiosInstance.interceptors.request.use((config) => {
      const token = localStorage.getItem("token");
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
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
