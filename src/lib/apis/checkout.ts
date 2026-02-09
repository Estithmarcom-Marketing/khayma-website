import { AxiosInstance } from "axios";
import {
  CalculationsType,
  DeliveryMethodType,
  PaymentMethodsType,
} from "../types/checkout";
import { ReceiptType } from "../types/receipt";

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

export async function getCalculations(
  axiosInstance: AxiosInstance,
  data: any,
): Promise<CalculationsType> {
  const res = await axiosInstance.post("/orders/calculate", data);
  return res.data.data.data;
}

export async function makeOrder(
  axiosInstance: AxiosInstance,
  data: {
    address_id: number;
    delivery_method_id: number;
    payment_method_id: number;
    promo_code?: string | undefined;
  },
): Promise<void> {
  return await axiosInstance.post("/orders", data);
}

export async function getReceipt(
  axiosInstance: AxiosInstance,
  id: string
): Promise<ReceiptType> {
  const res = await axiosInstance.get(`/orders/${id}/receipt`);
  return res.data.data.receipt;
}
