export interface PaginationType {
  first: string
  last: string
  next: string | null
  prev: string | null
}

export interface MetaType {
  current_page: number
  last_page: number
  total: number
}