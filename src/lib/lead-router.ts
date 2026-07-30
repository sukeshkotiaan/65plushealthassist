import { BUSINESS_HOURS } from "./constants";
import type { LeadRecord } from "@/types/lead";

/** Check if current time is within live buyer hours (9:30 AM – 6 PM EST) */
export function isWithinBusinessHours(): boolean {
  const now = new Date();
  const estString = now.toLocaleString("en-US", { timeZone: BUSINESS_HOURS.timezone });
  const est = new Date(estString);
  const hours = est.getHours();
  const minutes = est.getMinutes();
  const currentMinutes = hours * 60 + minutes;
  const startMinutes = BUSINESS_HOURS.startHour * 60 + BUSINESS_HOURS.startMinute;
  const endMinutes = BUSINESS_HOURS.endHour * 60 + BUSINESS_HOURS.endMinute;
  const day = est.getDay();
  // Mon-Fri only
  if (day === 0 || day === 6) return false;
  return currentMinutes >= startMinutes && currentMinutes < endMinutes;
}

/** States with active buyer coverage */
const ACTIVE_BUYER_STATES = new Set([
  "FL", "TX", "CA", "NY", "PA", "OH", "GA", "NC", "MI", "AZ",
  "TN", "IN", "MO", "WI", "CO", "SC", "AL", "LA", "KY", "OR",
  "OK", "CT", "UT", "IA", "NV", "AR", "MS", "KS", "NM", "NE",
  "ID", "WV", "HI", "NH", "ME", "MT", "RI", "DE", "SD", "ND",
  "AK", "DC", "VT", "WY",
]);

export function shouldRouteLive(lead: Partial<LeadRecord>): boolean {
  if (!isWithinBusinessHours()) return false;
  if (lead.state && !ACTIVE_BUYER_STATES.has(lead.state)) return false;
  if (!lead.turning65) return false; // Higher quality filter
  return true;
}

/** Route lead to live buyer API (Ringba / custom buyer) */
export async function routeToLiveBuyer(lead: Partial<LeadRecord>): Promise<{ success: boolean; response?: string }> {
  const buyerUrl = process.env.BUYER_API_URL;
  const buyerKey = process.env.BUYER_API_KEY;

  if (!buyerUrl) {
    return { success: false, response: "Buyer API not configured" };
  }

  try {
    const res = await fetch(buyerUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(buyerKey ? { Authorization: `Bearer ${buyerKey}` } : {}),
      },
      body: JSON.stringify({
        name: lead.fullName,
        phone: lead.phone,
        zip: lead.zip,
        state: lead.state,
        coverage: lead.coverageLookingFor || lead.coverage,
        turning65: lead.turning65,
        source: lead.source || "65plushealthassist",
        timestamp: lead.timestamp,
      }),
    });

    const text = await res.text();
    return { success: res.ok, response: text };
  } catch (err) {
    return { success: false, response: String(err) };
  }
}

/** Ringba webhook integration helper */
export async function sendToRingba(lead: Partial<LeadRecord>): Promise<{ success: boolean; response?: string }> {
  const ringbaUrl = process.env.RINGBA_API_URL;
  const ringbaKey = process.env.RINGBA_API_KEY;

  if (!ringbaUrl) {
    return { success: false, response: "Ringba API not configured" };
  }

  try {
    const res = await fetch(ringbaUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        ...(ringbaKey ? { "X-API-Key": ringbaKey } : {}),
      },
      body: JSON.stringify({
        caller_id: lead.phone,
        zip_code: lead.zip,
        state: lead.state,
        custom_fields: {
          name: lead.fullName,
          coverage: lead.coverageLookingFor || lead.coverage,
          turning65: String(lead.turning65),
        },
      }),
    });

    const text = await res.text();
    return { success: res.ok, response: text };
  } catch (err) {
    return { success: false, response: String(err) };
  }
}
