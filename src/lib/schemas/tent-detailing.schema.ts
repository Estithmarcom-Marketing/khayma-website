import z from "zod";

export const tentDetailingSchema = z.object({
  user_name: z.string().trim().min(1, "tent-detailing.nameRequired"),
  phone: z
    .string()
    .trim()
    .min(1, "tent-detailing.phoneRequired")
    .min(9, "tent-detailing.phoneMinLength")
    .max(15, "tent-detailing.phoneMaxLength")
    .regex(/^[0-9]+$/, "tent-detailing.phoneInvalid"),
  description: z.string().trim().min(1, "tent-detailing.descriptionRequired"),
  size: z.string().trim().min(1, "tent-detailing.sizeRequired"),
  images: z
    .array(z.instanceof(File))
    .min(1, "tent-detailing.imagesRequired")
});

export type TentDetailingFormData = z.infer<typeof tentDetailingSchema>;