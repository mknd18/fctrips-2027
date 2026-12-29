// schemas/enquirySchema.ts
import { z } from "zod";

// Define Geolocation Schema
export const geoLocationSchema = z.object({
  loc: z.string().optional(),
  country: z.string().optional(),
  state: z.string().optional(),
  city: z.string().optional(),
  postalCode: z.string().optional(),
  timezone: z.string().optional(),
  allowBrowserGeolocation: z.boolean().optional(),
  ip: z.string().optional(),
  browserCoordinates: z
    .array(z.number())
    .length(2, "Browser coordinates must contain latitude and longitude")
    .optional(),
});

// ✅ Define the equiry form validation schema using Zod
export const enquirySchema = z.object({
  fullname: z.string().min(3, "Your name must be at least 3 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Invalid Indian phone number"),
  travelDate: z
    .instanceof(Date)
    .optional()
    .refine((date) => {
      if (!date) return true; // Allow optional date
      return date > new Date(Date.now());
    }, "The travel date must be in the future"),
  packageId: z.string().optional(),
  message: z
    .string()
    .trim()
    .max(500, "Your message must be 500 characters or fewer")
    .optional(),
  geoLocation: geoLocationSchema.optional(),
});

// ✅ Define the type for the enquiry form data
export type TEnquiryForm = z.infer<typeof enquirySchema>;

// geoLocation Interface
export interface IGeoLocation {
  loc?: string; // Latitude and Longitude as "lat,long"
  country?: string;
  state?: string;
  city?: string;
  postalCode?: string;
  ip?: string;
  timezone?: string;
  allowBrowserGeolocation?: boolean;
  browserCoordinates?: [number, number];
}

/*







// export type TEnquiryPostRequest = TEnquiryForm & {
//   packageId: string | undefined;
//   geoLocation?: IGeoLocation | undefined;
// };


*/
