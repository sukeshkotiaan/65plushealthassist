import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { connectDB } from "@/lib/mongodb";
import { Lead } from "@/models/Lead";
import { getStateFromZip, validateZip, validatePhone } from "@/lib/zip-state";
import { getClientIP, getGeoFromIP } from "@/lib/geo";
import { shouldRouteLive, routeToLiveBuyer, sendToRingba } from "@/lib/lead-router";

const leadSchema = z.object({
  zip: z.string().min(5).max(5),
  ageStatus: z.enum(["turning_65", "already_65"]).optional(),
  hasMedicare: z.enum(["yes", "no", "not_sure"]).optional(),
  coverageLookingFor: z
    .enum(["medicare_advantage", "medicare_supplement", "part_d", "not_sure"])
    .optional(),
  turning65: z.boolean().optional(),
  fullName: z.string().min(2).max(100),
  phone: z.string().min(10).max(11),
  tcpaConsent: z.literal(true),
  consentTimestamp: z.string().optional(),
  state: z.string().optional(),
  source: z.string().optional(),
  campaign: z.string().optional(),
  abVariant: z.string().optional(),
});

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const parsed = leadSchema.safeParse(body);

    if (!parsed.success) {
      return NextResponse.json(
        { error: "Invalid form data", details: parsed.error.flatten() },
        { status: 400 }
      );
    }

    const data = parsed.data;

    if (!validateZip(data.zip)) {
      return NextResponse.json({ error: "Invalid ZIP code" }, { status: 400 });
    }

    if (!validatePhone(data.phone)) {
      return NextResponse.json({ error: "Invalid phone number" }, { status: 400 });
    }

    const state = data.state || getStateFromZip(data.zip) || undefined;
    const ipAddress = getClientIP(request.headers);
    const userAgent = request.headers.get("user-agent") || "";
    const geo = await getGeoFromIP(ipAddress);
    const timestamp = new Date().toISOString();
    const turning65 = data.turning65 ?? data.ageStatus === "turning_65";

    const leadData = {
      ...data,
      turning65,
      phone: data.phone.replace(/\D/g, "").slice(-10),
      state,
      city: geo?.city,
      ipAddress,
      userAgent,
      timestamp,
      geo: geo || undefined,
      routingStatus: "queued" as const,
    };

    await connectDB();
    const lead = await Lead.create(leadData);

    if (shouldRouteLive(leadData)) {
      const [buyerResult, ringbaResult] = await Promise.all([
        routeToLiveBuyer(leadData),
        sendToRingba(leadData),
      ]);

      const routed = buyerResult.success || ringbaResult.success;
      await Lead.updateOne(
        { _id: lead._id },
        {
          routingStatus: routed ? "routed_live" : "failed",
          buyerResponse: JSON.stringify({ buyer: buyerResult, ringba: ringbaResult }),
        }
      );
    }

    return NextResponse.json({ success: true, id: lead._id, state });
  } catch (err) {
    console.error("Lead submission error:", err);
    return NextResponse.json(
      { error: "Failed to process lead. Please try calling us directly." },
      { status: 500 }
    );
  }
}
