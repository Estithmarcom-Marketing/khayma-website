export interface DeliveryMethodType {
  id: number;
  name_ar: string;
  name_en: string;
}

export interface PaymentMethodsType {
  id: number;
  name_ar: string;
  name_en: string;
}

export interface CalculationsType {
  total: number;
  discount: number;
  shipping: number;
  subtotal: number;
}
