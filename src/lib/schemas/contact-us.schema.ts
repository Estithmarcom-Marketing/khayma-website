import z from "zod";

export const contactUsSchema = z.object({
  name: z.string().trim().min(1, "contact-us.nameRequired"),
  phone: z
    .string()
    .trim()
    .min(1, "contact-us.phoneRequired")
    .min(9, "contact-us.phoneMinLength")
    .max(15, "contact-us.phoneMaxLength")
    .regex(/^[0-9]+$/, "contact-us.phoneInvalid"),
  message: z
    .string()
    .trim()
    .min(1, "contact-us.messageRequired")
    .min(10, "contact-us.messageMinLength"),
});

export type ContactUsFormData = z.infer<typeof contactUsSchema>;
