import z from "zod";

export const rePaySchema = z.object({
  payment_method_id: z.number(),
  gateway: z.string().optional(),
});

export type RePayFormData = z.infer<typeof rePaySchema>;