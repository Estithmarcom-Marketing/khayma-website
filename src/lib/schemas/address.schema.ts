import z from "zod"

export const addressSchema = z.object({
  name: z.string().min(1, "address.nameRequired"),
  value: z.string().min(1, "address.valueRequired"),
  city_id: z.number().min(1, "address.cityRequired"),
})

export type AddressFormData = z.infer<typeof addressSchema>