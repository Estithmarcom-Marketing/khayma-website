import { AxiosInstance } from "axios";
import { AddressType } from "../types/address";

export async function getAddresses(axiosInstance: AxiosInstance): Promise<AddressType[]>{
  const res =  await axiosInstance.get('/addresses');
  return res.data.data.addresses
}

export async function createAddress(axiosInstance: AxiosInstance, values: {name: string, value: string, city_id: number}){
  return await axiosInstance.post('/addresses', values);
}

export async function updateAddress(axiosInstance: AxiosInstance, id: number, values: {name: string, value: string, city_id: number}){
  return await axiosInstance.patch(`/addresses/${id}`, values);
}

export async function deleteAddress(axiosInstance: AxiosInstance, id: number){
  return await axiosInstance.delete(`/addresses/${id}`);
}