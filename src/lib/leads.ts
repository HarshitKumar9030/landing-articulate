import type { NextRequest } from "next/server";

export const LEADS_INBOX = "team@articulatex.in";

export type ContactSubmission = {
  interest: string;
  message: string;
  role?: string;
  phone?: string;
  receivedAt: Date;
  channel: "website";
};

export type WebsiteLead = {
  name: string; email: string; company: string; title: string; source: string; stage: string; tags: string[]; notes: string; createdAt: Date;
  phone?: string; role?: string; contactConsent?: boolean; contactConsentAt?: Date;
  updatedAt?: Date; lastContactAt?: Date; lastInterest?: string; lastInquiry?: string; contactSubmissions?: ContactSubmission[];
};

export function hasAllowedOrigin(request: NextRequest) {
  const origin = request.headers.get("origin");
  const allowedOrigins = (process.env.ALLOWED_CONTACT_ORIGINS ?? "https://articulatex.in,https://www.articulatex.in").split(",").map((value) => value.trim()).filter(Boolean);
  return process.env.NODE_ENV !== "production" || !origin || allowedOrigins.includes(origin);
}

const attempts = new Map<string, number[]>();

/** Allows five requests per IP and form every 15 minutes. */
export function isRateLimited(request: NextRequest, form: string) {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ?? "unknown";
  const key = `${form}:${ip}`;
  const now = Date.now();
  const recent = (attempts.get(key) ?? []).filter((time) => time > now - 15 * 60_000);
  recent.push(now);
  attempts.set(key, recent);
  return recent.length > 5;
}

export async function getLeadsCollection() {
  // Imported on demand so a database outage or missing URI cannot stop the email from going out.
  const { getDb } = await import("@/lib/db");
  return (await getDb()).collection<WebsiteLead>("leads");
}

async function emailTeam({ subject, text, replyTo }: { subject: string; text: string; replyTo: string }) {
  const domain = process.env.MAILGUN_DOMAIN;
  const apiKey = process.env.MAILGUN_API_KEY;
  if (!domain || !apiKey) throw new Error("Mailgun is not configured (MAILGUN_DOMAIN, MAILGUN_API_KEY).");

  const response = await fetch(`https://api.mailgun.net/v3/${domain}/messages`, {
    method: "POST",
    headers: { Authorization: `Basic ${Buffer.from(`api:${apiKey}`).toString("base64")}` },
    body: new URLSearchParams({
      from: `ArticulateX Website <${process.env.MAILGUN_FROM_EMAIL || `noreply@${domain}`}>`,
      to: LEADS_INBOX,
      subject: subject.replace(/\s+/g, " "),
      text,
      "h:Reply-To": replyTo,
    }),
    signal: AbortSignal.timeout(10_000),
  });
  if (!response.ok) throw new Error(`Mailgun returned ${response.status}: ${await response.text()}`);
}

/**
 * Emails the entry to the team and stores it. Returns false only when both fail,
 * so a visitor never sees a success message for an entry that went nowhere.
 */
export async function deliverLead(save: () => Promise<unknown>, email: Parameters<typeof emailTeam>[0]) {
  const [emailed, saved] = await Promise.allSettled([emailTeam(email), save()]);
  if (emailed.status === "rejected") console.error("Lead email was not sent:", emailed.reason);
  if (saved.status === "rejected") console.error("Lead was not saved:", saved.reason);
  return emailed.status === "fulfilled" || saved.status === "fulfilled";
}
