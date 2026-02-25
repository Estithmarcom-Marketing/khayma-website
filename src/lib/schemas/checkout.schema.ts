import z from "zod";

export const checkoutSchema = z.object({
  // name: z.string().min(2, "account.info.minName").max(15, "account.info.maxName"),
  // email: z.string().email("account.info.emailValidation").optional().or(z.literal("")),
  address_id: z.number().min(1, "checkout.address.required"),
  delivery_method_id: z.number(),
  payment_method_id: z.number(),
  gateway: z.string().optional(),
  promo_code: z.string().optional(),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;