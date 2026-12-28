import { z } from "zod";

// Rules for a contact form message. `trap` is a hidden field a person leaves empty.
export const contactSchema = z.object({
  name: z.string().trim().min(1, "Please enter your name.").max(100),
  email: z.string().trim().email("Please enter a valid email address.").max(255),
  message: z
    .string()
    .trim()
    .min(10, "Please write at least 10 characters.")
    .max(2000, "Please keep your message under 2000 characters."),
  trap: z.string().max(200).default(""),
});

export type ContactInput = z.input<typeof contactSchema>;
