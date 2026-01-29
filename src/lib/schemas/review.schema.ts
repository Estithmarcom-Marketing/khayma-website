import { z } from "zod"

export const reviewSchema = z.object({
  product_id: z.number(),
  rating: z
    .number()
    .min(1, "reviews.dialog.ratingValidation")
    .max(5, "reviews.dialog.ratingValidation"),
  comment: z
    .string()
    .min(10, "reviews.dialog.min")
})

export type ReviewFormValues = z.infer<typeof reviewSchema>