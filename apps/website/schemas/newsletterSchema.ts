// schemas/newsletterSchema.ts
import { z } from "zod";

// ✅ Define the equiry form validation schema using Zod
export const newsletterSchema = z.object({
  name: z.string().min(3, "Your name must be at least 3 characters").optional(),
  email: z.string().email("Invalid email address"),
});

// ✅ Define the type for the newsletter form data
export type TNewsletterForm = z.infer<typeof newsletterSchema>;
