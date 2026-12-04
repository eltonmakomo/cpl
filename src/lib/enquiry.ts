import { z } from "zod";

export const enquirySchema = z.object({
  kind: z.enum(["contact", "quote"]),
  name: z.string().trim().min(2, "Please enter your name").max(120),
  company: z.string().trim().max(160).optional().or(z.literal("")),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  email: z.string().trim().email("Please enter a valid email").max(255),
  product_category: z.string().trim().max(80).optional().or(z.literal("")),
  message: z.string().trim().min(5, "Please tell us a little more").max(4000),
});

export type Enquiry = z.infer<typeof enquirySchema>;
