import { PaginationType } from "./pagination"
import { ProductVariationType } from "./product-variation"

export interface ProductReminderType {
  id: number
  product_variation: ProductVariationType
}

export interface ProductReminderRes {
  product_reminders: ProductReminderType[]
  links: PaginationType
}