import { DeliveryMethodType, PaymentMethodsType } from "./checkout"
import { ColorType } from "./color"
import { MetaType, PaginationType } from "./pagination"
import { imagesType } from "./product"

export interface OrderCartItems {
  quantity: number
  price: string
  color: ColorType | null
  size: {
    name_ar: string
    name_en: string
  } | null
  offer: string | null
  total: string
  product_variation_id: number
  product: {
    name_en: string
    name_ar: string
    slug_ar: string
    slug_en: string
    images: imagesType[]
  }
}

export type OrderStatusType =
  | "all"
  | "pending"
  | "processing"
  | "shipped"
  | "delivered"
  | "canceled"

export interface OrderPaymentType {
  amount: string
  gateway: string | null
  status: "completed" | "pending" | "failed"
}

export interface OrderItemType {
  id: string
  subtotal: string
  status: OrderStatusType
  tax: string
  shipping: string
  total: string
  can_cancel: boolean
  can_repay: boolean
  items: OrderCartItems[]
  discount: string
  address_details: string
  phone: string
  promo_code: string
  delivery_method: DeliveryMethodType
  payment_method: PaymentMethodsType
  delivered_at: string | null
  created_at: string
  updated_at: string
  payment: OrderPaymentType[]
}

export interface OrderRes {
  orders: OrderItemType[]
  links: PaginationType
  meta: MetaType
}