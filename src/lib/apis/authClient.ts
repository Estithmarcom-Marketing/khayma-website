import { AxiosInstance } from "axios";

export async function sendOtp(axiosInstance: AxiosInstance,phone: string): Promise<void>{
  return await axiosInstance.post('/auth/otp', { phone });
}

export async function login(axiosInstance: AxiosInstance,values: {phone: string, otp_code: string}): Promise<void>{
  return await axiosInstance.post('/auth/login', values);
}

export async function getUserClient(axiosInstance: AxiosInstance): Promise<void>{
  return await axiosInstance.get('/profile');
}