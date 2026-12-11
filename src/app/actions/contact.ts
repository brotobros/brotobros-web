"use server";

import { isRateLimited, sendNotification } from "@/lib/mail";
import { site } from "@/lib/site";
import { contactSchema, fieldErrorsFrom, readContactForm, type ContactField } from "@/lib/validation";

export type ContactResult =
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<ContactField, string>> };

export async function sendContact(formData: FormData): Promise<ContactResult> {
  // Honeypot: bots fill hidden fields, people don't.
  if (String(formData.get("website") ?? "") !== "") {
    return { status: "success", message: "Thanks — your project details are with us." };
  }

  const parsed = contactSchema.safeParse(readContactForm(formData));
  if (!parsed.success) {
    return { status: "error", message: "Check the highlighted fields and try again.", fieldErrors: fieldErrorsFrom(parsed.error) };
  }

  if (await isRateLimited("contact")) {
    return { status: "error", message: `Too many messages in a short time. Try again in a few minutes or email ${site.email}.` };
  }

  const data = parsed.data;
  const sent = await sendNotification({
    subject: `New project enquiry from ${data.name}`,
    heading: "New project enquiry",
    replyTo: data.email,
    rows: [
      ["Name", data.name],
      ["Email", data.email],
      ["Phone", data.phone],
      ["Interested in", data.services.join(", ")],
    ],
    bodyTitle: "Project details",
    body: data.message,
  });

  if (!sent) {
    return {
      status: "error",
      message: `We couldn't send your message right now. Email us at ${site.email} or message us on WhatsApp instead.`,
    };
  }

  return { status: "success", message: "Thanks! Your project details are with us — we'll reply by email soon." };
}
