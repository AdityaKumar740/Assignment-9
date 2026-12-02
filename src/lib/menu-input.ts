import { z } from "zod";
import { isMenuCategoryName } from "@/lib/menu";

const imageUrlSchema = z
  .string()
  .trim()
  .min(1, "Enter an image URL.")
  .refine((value) => /^https?:\/\/\S+$/i.test(value), {
    message: "Image URLs must start with http:// or https://.",
  });

export const menuItemCreateSchema = z.object({
  itemName: z
    .string()
    .trim()
    .min(2, "Item name must be at least 2 characters.")
    .max(100, "Item name must be 100 characters or fewer."),
  category: z.string().refine(isMenuCategoryName, {
    message: "Choose a valid menu category.",
  }),
  description: z
    .string()
    .trim()
    .min(10, "Description must be at least 10 characters.")
    .max(2000, "Description must be 2,000 characters or fewer."),
  price: z
    .number()
    .positive("Price must be greater than zero.")
    .max(10000, "Price must be $10,000 or less."),
  location: z
    .string()
    .trim()
    .min(2, "Location must be at least 2 characters.")
    .max(120, "Location must be 120 characters or fewer."),
  images: z
    .array(imageUrlSchema)
    .min(1, "Add at least one image URL.")
    .max(6, "Add no more than 6 image URLs."),
  isAvailable: z.boolean().optional(),
});

export const menuItemUpdateSchema = menuItemCreateSchema.partial();

export type MenuItemInput = z.infer<typeof menuItemCreateSchema>;
export type MenuItemUpdateInput = z.infer<typeof menuItemUpdateSchema>;

export function getValidationErrors(error: z.ZodError) {
  const errors: Record<string, string> = {};

  for (const issue of error.issues) {
    const key = typeof issue.path[0] === "string" ? issue.path[0] : "form";
    if (!errors[key]) {
      errors[key] = issue.message;
    }
  }

  return errors;
}
