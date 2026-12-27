import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { LEAD_ROLES } from "@/constants";
import { deliverLead, getLeadsCollection, hasAllowedOrigin, isRateLimited } from "@/lib/leads";

const INTEREST = "Free demo class";

const submissionSchema = z.object({
  name: z.string().trim().min(2).max(120),
  email: z.string().trim().toLowerCase().email().max(254),
  phone: z.string().regex(/^\+[1-9]\d{6,14}$/),
  role: z.enum(LEAD_ROLES),
  preparingFor: z.string().trim().max(5_000).default(""),
  consent: z.literal(true),
});

const fieldErrors: Record<string, string> = {
  name: "Please enter your name.",
  email: "Please enter a valid email address.",
  phone: "Please enter a valid phone number with its country code.",
  role: "Please choose what describes you best.",
  preparingFor: "Please shorten what you are preparing for.",
  consent: "Please tick the box so we can contact you about your demo.",
};

export async function POST(request: NextRequest) {
  if (!hasAllowedOrigin(request)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  if (isRateLimited(request, "contact")) return NextResponse.json({ error: "Please wait a few minutes before trying again." }, { status: 429 });

  const parsed = submissionSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) {
    const field = String(parsed.error.issues[0]?.path[0] ?? "");
    return NextResponse.json({ error: fieldErrors[field] ?? "Please check your details and try again." }, { status: 400 });
  }

  const { name, email, phone, role, preparingFor } = parsed.data;
  const now = new Date();

  const delivered = await deliverLead(
    async () => (await getLeadsCollection()).updateOne(
      { email },
      {
        $setOnInsert: { email, company: "", title: "", source: "Website", stage: "new", tags: ["website"], notes: preparingFor, createdAt: now },
        $set: { name, phone, role, contactConsent: true, contactConsentAt: now, updatedAt: now, lastContactAt: now, lastInterest: INTEREST, lastInquiry: preparingFor },
        $push: { contactSubmissions: { $each: [{ interest: INTEREST, message: preparingFor, role, phone, receivedAt: now, channel: "website" }], $slice: -20 } },
      },
      { upsert: true },
    ),
    {
      subject: `Free demo request: ${name} (${role})`,
      replyTo: email,
      text: [
        `Name: ${name}`,
        `Email: ${email}`,
        `Phone / WhatsApp: ${phone}`,
        `I am a: ${role}`,
        `OK to contact on call, WhatsApp or email: Yes`,
        "",
        "Preparing for:",
        preparingFor || "(left blank)",
      ].join("\n"),
    },
  );

  if (!delivered) return NextResponse.json({ error: "We could not send your request. Please try again, or message us on WhatsApp." }, { status: 500 });
  return NextResponse.json({ ok: true }, { status: 201 });
}
