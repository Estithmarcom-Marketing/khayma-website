import { AxiosInstance } from "axios";
import { NotificationRes } from "../types/notification";

export async function getNotifications(
  axiosInstance: AxiosInstance,
): Promise<NotificationRes> {
  const res = await axiosInstance.get("/notifications");
  return res.data.data;
}

export async function markAllRead(
  axiosInstance: AxiosInstance,
): Promise<void> {
  return await axiosInstance.post("/notifications");
}