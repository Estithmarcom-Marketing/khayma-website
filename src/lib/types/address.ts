import { cityType } from "./city"

export type AddressType = {
  id: number
  name: string
  city: cityType
  value: string
  is_default: boolean
}