import { z } from "zod";
import { serviceOptions } from "@/lib/site";

const name = z.string().trim().min(2, "Enter your name.").max(80, "Keep your name under 80 characters.");
const email = z.string().trim().toLowerCase().pipe(z.email("Enter a valid email address, like you@company.com."));

/* ───────────── Contact ───────────── */

export const contactSchema = z.object({
  name,
  email,
  phone: z
    .string()
    .trim()
    .max(20, "Enter a valid phone number.")
    .refine((value) => value === "" || /^\+?[\d\s()-]{7,20}$/.test(value), "Enter a valid phone number."),
  services: z.array(z.enum(serviceOptions)).max(serviceOptions.length),
  message: z
    .string()
    .trim()
    .min(10, "Tell us a little more — at least 10 characters.")
    .max(4000, "Keep your message under 4,000 characters."),
});

export type ContactInput = z.infer<typeof contactSchema>;
export type ContactField = keyof ContactInput;

export function readContactForm(formData: FormData) {
  return {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    phone: String(formData.get("phone") ?? ""),
    services: formData.getAll("services").map(String),
    message: String(formData.get("message") ?? ""),
  };
}

/* ───────────── Careers ───────────── */

export const careersSchema = z.object({
  name,
  email,
  role: z.string().trim().min(1, "Choose a role.").max(120),
  portfolio: z
    .string()
    .trim()
    .max(300)
    .refine((value) => value === "" || /^https?:\/\/\S+\.\S+/.test(value), "Enter a full link, starting with https://"),
  message: z
    .string()
    .trim()
    .min(20, "Tell us a little about yourself — at least 20 characters.")
    .max(4000, "Keep your message under 4,000 characters."),
});

export type CareersInput = z.infer<typeof careersSchema>;
export type CareersField = keyof CareersInput;

export function readCareersForm(formData: FormData) {
  return {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    role: String(formData.get("role") ?? ""),
    portfolio: String(formData.get("portfolio") ?? ""),
    message: String(formData.get("message") ?? ""),
  };
}

/* ───────────── Shared ───────────── */

export function fieldErrorsFrom<Field extends string>(error: z.ZodError) {
  const errors: Partial<Record<Field, string>> = {};
  for (const issue of error.issues) {
    const key = issue.path[0] as Field | undefined;
    if (key && !errors[key]) errors[key] = issue.message;
  }
  return errors;
}
