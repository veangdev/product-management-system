import { z } from "zod";

export const productSchema = z.object({
  title: z.string().min(1, "Product name is required"),
  description: z.string().optional(),
  category: z.string().min(1, "Category is required"),
  price: z.string().refine((val) => !isNaN(Number(val)) && Number(val) > 0, {
    message: "Base price must be a positive number",
  }),
  discountPercentage: z
    .string()
    .optional()
    .refine(
      (val) =>
        val === "" ||
        (!isNaN(Number(val)) && Number(val) >= 0 && Number(val) <= 100),
      {
        message: "Discount must be between 0 and 100",
      }
    ),
  sku: z.string().min(1, "SKU is required"),
  quantity: z.string().refine((val) => /^\d+$/.test(val), {
    message: "Quantity must be a valid number",
  }),
});

export type ProductFormData = z.infer<typeof productSchema>;
