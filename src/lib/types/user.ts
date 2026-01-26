export interface UserType {
  id: number
  name: string
  email: string
  phone: string
  image: string | null
  created_at: string
  updated_at: string
  roles: []
  permissions: []
}