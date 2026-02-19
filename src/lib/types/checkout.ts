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
  price_before_offer: number;
  discount_of_offer: number;
  discount_of_promo_code: number;
  discount_total: number;
  tax: number
  discount: number;
  shipping: number;
  subtotal: number;
  total: number;
}
