import { NextRequest, NextResponse } from "next/server";
import { getClientIP, getGeoFromIP } from "@/lib/geo";
import { getStateFromZip } from "@/lib/zip-state";

export async function GET(request: NextRequest) {
  const ip = getClientIP(request.headers);
  const geo = await getGeoFromIP(ip);
  const zip = request.nextUrl.searchParams.get("zip");
  const stateFromZip = zip ? getStateFromZip(zip) : null;

  return NextResponse.json({
    ip,
    geo,
    state: stateFromZip || (geo?.region ? mapRegionToState(geo.region) : null),
  });
}

function mapRegionToState(region: string): string | null {
  const map: Record<string, string> = {
    Florida: "FL", Texas: "TX", California: "CA", "New York": "NY",
    Pennsylvania: "PA", Ohio: "OH", Georgia: "GA", "North Carolina": "NC",
    Michigan: "MI", Arizona: "AZ", Tennessee: "TN", Indiana: "IN",
  };
  return map[region] || null;
}
