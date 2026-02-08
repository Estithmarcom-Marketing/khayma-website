import { PaginationType } from "./pagination"

export interface NotificationItemType {
  id: number
  title: string
  body: string
  type: string
  is_read: boolean
  created_at: string
}

export interface NotificationRes {
  notifications: NotificationItemType[]
  links: PaginationType
}