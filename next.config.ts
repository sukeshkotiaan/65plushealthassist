import type { NextConfig } from "next";
import { initOpenNextCloudflareForDev } from "@opennextjs/cloudflare";

const nextConfig: NextConfig = {
  serverExternalPackages: ["mongoose"],
  images: {
    formats: ["image/avif", "image/webp"],
  },
  async redirects() {
    if (process.env.CF_STATIC === "1") return [];
    return [
      {
        source: "/free-quote",
        destination: "/#quote-form",
        permanent: true,
      },
    ];
  },
  // Static export only when building cloudflare-upload.zip for manual upload
  ...(process.env.CF_STATIC === "1"
    ? { output: "export" as const, images: { unoptimized: true } }
    : {}),
};

export default nextConfig;

initOpenNextCloudflareForDev();
