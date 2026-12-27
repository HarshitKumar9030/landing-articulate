import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { CONTACT } from "@/constants";
import { deliverLead, getLeadsCollection, hasAllowedOrigin, isRateLimited } from "@/lib/leads";

const INTEREST = "Brochure download";

const requestSchema = z.object({ email: z.string().trim().toLowerCase().email().max(254) });

export async function POST(request: NextRequest) {
  if (!hasAllowedOrigin(request)) return NextResponse.json({ error: "Invalid request origin." }, { status: 403 });
  if (isRateLimited(request, "brochure")) return NextResponse.json({ error: "Please wait a few minutes before trying again." }, { status: 429 });

  const parsed = requestSchema.safeParse(await request.json().catch(() => null));
  if (!parsed.success) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });

  const { email } = parsed.data;
  const now = new Date();

  const delivered = await deliverLead(
    async () => (await getLeadsCollection()).updateOne(
      { email },
      {
        $setOnInsert: { name: email, email, company: "", title: "", source: "Website", stage: "new", tags: ["website", "brochure"], notes: INTEREST, createdAt: now },
        $set: { updatedAt: now, lastInterest: INTEREST },
        $push: { contactSubmissions: { $each: [{ interest: INTEREST, message: "", receivedAt: now, channel: "website" }], $slice: -20 } },
      },
      { upsert: true },
    ),
    { subject: `Brochure download: ${email}`, replyTo: email, text: `${email} downloaded the brochure from the website.` },
  );

  if (!delivered) return NextResponse.json({ error: "We could not prepare the brochure. Please try again." }, { status: 500 });
  return NextResponse.json({ url: CONTACT.brochureUrl }, { status: 201 });
}
