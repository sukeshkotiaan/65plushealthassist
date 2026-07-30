"use client";

import { useEffect, useState } from "react";

export default function GeoHeadline() {
  const [location, setLocation] = useState<string | null>(null);

  useEffect(() => {
    fetch("/api/geo")
      .then((r) => r.json())
      .then((data) => {
        const city = data.geo?.city;
        const region = data.geo?.region;
        if (city && region) setLocation(`${city}, ${region}`);
        else if (region) setLocation(region);
      })
      .catch(() => {});
  }, []);

  if (!location) return null;

  return (
    <p className="text-base font-bold text-[#1565C0] mb-3 flex items-center gap-2">
      <span className="text-lg">📍</span>
      Best Medicare Plans in <span className="underline decoration-[#2E7D32] decoration-2">{location}</span>
    </p>
  );
}
