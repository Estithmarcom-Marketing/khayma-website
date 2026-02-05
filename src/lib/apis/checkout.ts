import { AxiosInstance } from "axios";
import { DeliveryMethodType, PaymentMethodsType } from "../types/checkout";

export async function getDeliveryMethods(
  axiosInstance: AxiosInstance,
): Promise<DeliveryMethodType[]> {
  const res = await axiosInstance.get("/delivery-methods");
  return res.data.data.delivery_methods;
}

export async function getPaymentsMethods(
  axiosInstance: AxiosInstance,
): Promise<PaymentMethodsType[]> {
  const res = await axiosInstance.get("/payment-methods");
  return res.data.data.payment_methods;
}