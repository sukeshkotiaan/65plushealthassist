import type { GeoData } from "@/types/lead";

/** Resolve geo data from IP using free ip-api.com (server-side only) */
export async function getGeoFromIP(ip: string): Promise<GeoData | null> {
  if (!ip || ip === "127.0.0.1" || ip === "::1" || ip.startsWith("192.168.")) {
    return null;
  }

  try {
    const res = await fetch(
      `http://ip-api.com/json/${ip}?fields=status,country,regionName,city,lat,lon,timezone`,
      { next: { revalidate: 3600 } }
    );
    const data = await res.json();

    if (data.status !== "success") return null;

    return {
      country: data.country,
      region: data.regionName,
      city: data.city,
      latitude: data.lat,
      longitude: data.lon,
      timezone: data.timezone,
    };
  } catch {
    return null;
  }
}

/** Extract client IP from request headers */
export function getClientIP(headers: Headers): string {
  return (
    headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    headers.get("x-real-ip") ||
    "127.0.0.1"
  );
}
