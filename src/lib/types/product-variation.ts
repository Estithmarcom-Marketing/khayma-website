import { ColorType } from "./color"

export interface ProductVariationType {
  id: number
  product_id: number
  sku: string
  price: number
  stock_quantity: number
  is_active: boolean
  offer: number
  offer_expired_date: null
  color: ColorType
  size: {
    id: number
    name_en: string
    name_ar: string
  }
}