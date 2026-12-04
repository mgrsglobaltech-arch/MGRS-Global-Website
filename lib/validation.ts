import { z } from "zod";

export const interests = [
  "AI Lead Automation",
  "Meta ads",
  "Creatives",
  "Software",
  "Staffing",
  "Other",
] as const;

export const adSpendRanges = [
  "Not running ads yet",
  "Under ₹50,000 / month",
  "₹50,000 – ₹2,00,000 / month",
  "₹2,00,000 – ₹10,00,000 / month",
  "Over ₹10,00,000 / month",
  "International (USD)",
] as const;

const phone = z
  .string()
  .trim()
  .min(7, "Enter a valid phone number")
  .max(20, "Enter a valid phone number")
  .regex(/^[+()\d\s-]+$/, "Use digits, spaces, + or - only");

export const contactSchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  email: z.email("Enter a valid email address").max(160),
  phone,
  interest: z.enum(interests, { message: "Choose what you're interested in" }),
  adSpend: z.string().max(60).optional().or(z.literal("")),
  message: z.string().trim().min(10, "Tell us a little more (at least 10 characters)").max(3000),
  context: z.string().max(1000).optional().or(z.literal("")),
});
export type ContactInput = z.infer<typeof contactSchema>;

export const MAX_CV_BYTES = 5 * 1024 * 1024;
export const CV_TYPES = [
  "application/pdf",
  "application/msword",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
];

export const applySchema = z.object({
  name: z.string().trim().min(2, "Please enter your name").max(100),
  email: z.email("Enter a valid email address").max(160),
  phone,
  role: z.string().trim().min(1, "Choose a role").max(120),
  link: z.union([z.literal(""), z.url("Enter a full URL (https://…)").max(300)]).optional(),
  message: z.string().trim().max(3000).optional().or(z.literal("")),
});
export type ApplyInput = z.infer<typeof applySchema>;

export type ActionResult =
  | { ok: true }
  | { ok: false; error: string; fieldErrors?: Record<string, string>; /** Pre-filled WhatsApp link when online delivery is unavailable. */ whatsapp?: string };
