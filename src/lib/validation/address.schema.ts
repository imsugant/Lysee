import { z } from "zod";

export const addressSchema = z.object({
  name: z.string().min(2, "Full name must be at least 2 characters"),
  phone: z.string().regex(/^[6-9]\d{9}$/, "Please enter a valid 10-digit Indian phone number"),
  flat: z.string().min(1, "Flat, House, or Apartment number is required"),
  street: z.string().min(3, "Street details are required"),
  area: z.string().min(2, "Area or Locality is required"),
  city: z.string().min(2, "City name is required"),
  state: z.string().min(2, "State name is required"),
  country: z.string().min(2, "Country is required").default("India"),
  pin_code: z.string().regex(/^\d{6}$/, "PIN code must be exactly 6 digits"),
  is_default: z.boolean().default(false),
  gst_number: z.string().max(15, "GSTIN cannot exceed 15 characters").optional().nullable(),
});

export type AddressInput = z.infer<typeof addressSchema>;
