import { PaginationType } from "./pagination"

export interface NotificationItemType {
  id: number
  title_ar: string
  title_em: string
  body_ar: string
  body_en: string
  type: string
  is_read: boolean
  created_at: string
}

export interface NotificationRes {
  notifications: NotificationItemType[]
  links: PaginationType
}