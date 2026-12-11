"use server";

import { isRateLimited, sendNotification } from "@/lib/mail";
import { site } from "@/lib/site";
import { careersSchema, fieldErrorsFrom, readCareersForm, type CareersField } from "@/lib/validation";

export type CareersResult =
  | { status: "success"; message: string }
  | { status: "error"; message: string; fieldErrors?: Partial<Record<CareersField, string>> };

export async function sendApplication(formData: FormData): Promise<CareersResult> {
  if (String(formData.get("website") ?? "") !== "") {
    return { status: "success", message: "Thanks — your application is with us." };
  }

  const parsed = careersSchema.safeParse(readCareersForm(formData));
  if (!parsed.success) {
    return {
      status: "error",
      message: "Check the highlighted fields and try again.",
      fieldErrors: fieldErrorsFrom<CareersField>(parsed.error),
    };
  }

  if (await isRateLimited("careers")) {
    return { status: "error", message: `Too many applications in a short time. Try again later or email ${site.email}.` };
  }

  const data = parsed.data;
  const sent = await sendNotification({
    subject: `Career application: ${data.role} — ${data.name}`,
    heading: "New career application",
    replyTo: data.email,
    rows: [
      ["Name", data.name],
      ["Email", data.email],
      ["Role", data.role],
      ["Portfolio", data.portfolio],
    ],
    bodyTitle: "About them",
    body: data.message,
  });

  if (!sent) {
    return {
      status: "error",
      message: `We couldn't send your application right now. Email it to ${site.email} instead.`,
    };
  }

  return { status: "success", message: "Thanks for applying! We read every application and will reply by email." };
}
