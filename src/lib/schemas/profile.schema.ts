import { z } from "zod";

export const profileSchema = z.object({
  name: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(15, "Name must not exceed 15 characters"),
  email: z
    .string()
    .email("Please enter a valid email address")
    .or(z.literal(""))
    .transform((val) => val === "" ? null : val)
    .nullable(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;