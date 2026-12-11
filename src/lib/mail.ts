import "server-only";

import { headers } from "next/headers";
import { Resend } from "resend";

// Best-effort, per-instance throttle. Use a shared store (e.g. Upstash) if you need strict limits.
const WINDOW_MS = 10 * 60 * 1000;
const MAX_PER_WINDOW = 5;
const hits = new Map<string, number[]>();

export async function isRateLimited(scope: string) {
  const requestHeaders = await headers();
  const ip =
    requestHeaders.get("x-forwarded-for")?.split(",")[0]?.trim() || requestHeaders.get("x-real-ip") || "unknown";
  const key = `${scope}:${ip}`;
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((time) => now - time < WINDOW_MS);
  recent.push(now);
  hits.set(key, recent);
  return recent.length > MAX_PER_WINDOW;
}

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (char) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[char]!);

type MailInput = {
  subject: string;
  heading: string;
  replyTo: string;
  rows: [label: string, value: string][];
  bodyTitle: string;
  body: string;
};

/** Sends a notification email via Resend. Returns false (and logs why) if it couldn't be sent. */
export async function sendNotification({ subject, heading, replyTo, rows, bodyTitle, body }: MailInput) {
  const apiKey = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!apiKey || !to || !from) {
    console.error("[mail] RESEND_API_KEY, CONTACT_TO_EMAIL and CONTACT_FROM_EMAIL must all be set.");
    return false;
  }

  const html = `
    <div style="font-family:Arial,sans-serif;max-width:600px;color:#161125">
      <h2 style="margin:0 0 16px">${escapeHtml(heading)}</h2>
      <table cellpadding="8" style="border-collapse:collapse;width:100%">
        ${rows
          .map(
            ([label, value]) =>
              `<tr><td style="border-bottom:1px solid #eee;width:140px;color:#666">${escapeHtml(label)}</td><td style="border-bottom:1px solid #eee">${escapeHtml(value || "—")}</td></tr>`,
          )
          .join("")}
      </table>
      <h3 style="margin:24px 0 8px">${escapeHtml(bodyTitle)}</h3>
      <p style="white-space:pre-wrap;line-height:1.6">${escapeHtml(body)}</p>
    </div>`;
  const text = [...rows.map(([label, value]) => `${label}: ${value || "—"}`), "", `${bodyTitle}:`, body].join("\n");

  try {
    const resend = new Resend(apiKey);
    const { error } = await resend.emails.send({
      from,
      to: to.split(",").map((address) => address.trim()),
      replyTo,
      subject,
      html,
      text,
    });
    if (error) throw new Error(error.message);
    return true;
  } catch (error) {
    console.error("[mail] Resend failed:", error);
    return false;
  }
}
