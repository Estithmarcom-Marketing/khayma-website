import { ColorType } from "./color"

export interface ProductPropertiesType {
  id: number
  name_ar: string
  name_en: string
  value_ar: string
  value_en: string
}

export interface ProductVariationType {
  id: number
  product_id: number
  sku: string
  price: number
  stock_quantity: number
  is_active: boolean
  is_in_reminder: boolean
  offer: number
  offer_expired_date: null
  color: ColorType | null
  size: {
    id: number
    name_en: string
    name_ar: string
  } | null
  properties: ProductPropertiesType[]
}