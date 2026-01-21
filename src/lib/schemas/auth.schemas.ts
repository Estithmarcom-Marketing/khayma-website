import { z } from "zod"

export const loginSchema = z.object({
  phone: z
    .string()
    .trim()
    .min(1, "login.phoneRequired")
    .min(10, "login.phoneMinLength")
    .max(15, "login.phoneMaxLength")
    .regex(/^[0-9]+$/, "login.phoneInvalid"),
})

export const otpSchema = z.object({
  otp_code: z
    .string()
    .length(4, "otpLength")
    .regex(/^[0-9]+$/, "otpInvalid"),
})

export type LoginFormData = z.infer<typeof loginSchema>
export type OtpFormData = z.infer<typeof otpSchema>
