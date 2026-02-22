import { AxiosInstance } from "axios"
import { UserType } from "../types/user"

export async function sendOtp(
  axiosInstance: AxiosInstance,
  phone: string,
): Promise<void> {
  return await axiosInstance.post("/auth/otp", { phone })
}

export async function login(
  axiosInstance: AxiosInstance,
  values: { phone: string; otp_code: string },
) {
  return await axiosInstance.post("/auth/login", values)
}

export async function getUserClient(
  axiosInstance: AxiosInstance,
): Promise<UserType> {
  const res = await axiosInstance.get("/profile")
  return res.data.data.user
}

export async function updateProfile(axiosInstance: AxiosInstance, values: any) {
  return await axiosInstance.post("/profile", values)
}

export async function updateProfilePatch(axiosInstance: AxiosInstance, values: any) {
  return await axiosInstance.patch("/profile", values)
}

export async function logout(axiosInstance: AxiosInstance) {
  return await axiosInstance.post("/auth/logout")
}

export async function updatePhoneOtp(axiosInstance: AxiosInstance) {
  return await axiosInstance.post("/profile/phone/otp")
}

export async function verifyOtpAndNewPhone(
  axiosInstance: AxiosInstance,
  values: { otp_code: string; new_phone: string },
): Promise<void> {
  return await axiosInstance.post("/profile/phone/verify", values)
}

export async function updatePhone(
  axiosInstance: AxiosInstance,
  values: { otp_code: string; new_phone: string },
): Promise<void> {
  return await axiosInstance.patch("/profile/phone", values)
}
