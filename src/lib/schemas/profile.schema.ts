import { z } from "zod";

export const profileSchema = z.object({
  name: z
    .string()
    .trim()
    .min(2, "account.info.minName")
    .max(30, "account.info.maxName"),
  email: z
    .string()
    .email("account.info.emailValidation")
    .or(z.literal(""))
    .transform((val) => val === "" ? null : val)
    .nullable(),
});

export type ProfileFormValues = z.infer<typeof profileSchema>;