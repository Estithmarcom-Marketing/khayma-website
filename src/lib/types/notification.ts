import { MetaType, PaginationType } from "./pagination"

export interface NotificationItemType {
  id: number
  title_ar: string
  title_em: string
  body_ar: string
  body_en: string
  type: "order_placed" | "order_status_updated" | "product_back_in_stock" | "order_paid" | "product_reminder_placed"
  is_read: boolean
  created_at: string
  notifiable_id: string | number
}

export interface NotificationRes {
  notifications: NotificationItemType[]
  links: PaginationType
  meta: MetaType
}