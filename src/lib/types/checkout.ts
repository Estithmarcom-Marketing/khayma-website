export interface DeliveryMethodType {
  id: number;
  name_ar: string;
  name_en: string;
  has_shipping_cost: 0 | 1;
}

export interface PaymentGatewayType {
  id: number;
  image: string;
  name_ar: string;
  name_en: string;
  gateway: string;
}

export interface PaymentMethodsType {
  id: number;
  image: string;
  name_ar: string;
  name_en: string;
  payment_gateway: PaymentGatewayType[]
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
