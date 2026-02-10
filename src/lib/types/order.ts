import { DeliveryMethodType, PaymentMethodsType } from "./checkout"
import { PaginationType } from "./pagination"
import { imagesType } from "./product"

export interface OrderCartItems {
  quantity: number
  price: string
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

export interface OrderItemType {
  id: string
  subtotal: string
  status: OrderStatusType
  tax: string
  shipping: string
  total: string
  items: OrderCartItems[]
  address_details: string
  phone: string
  delivery_method: DeliveryMethodType
  payment_method: PaymentMethodsType
  delivered_at: string | null
  created_at: string
  updated_at: string
}

export interface OrderRes {
  orders: OrderItemType[]
  links: PaginationType
}