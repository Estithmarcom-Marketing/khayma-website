import z from "zod";

export const step1Schema = z.object({
  current_otp: z.string().length(4, "validation.otp"),
  new_phone: z.string().min(9, "validation.phone"),
});

export const step2Schema = z.object({
  new_otp: z.string().length(4, "validation.otp"),
});

export type Step1Values = z.infer<typeof step1Schema>;
export type Step2Values = z.infer<typeof step2Schema>;