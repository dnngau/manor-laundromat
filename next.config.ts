import type { NextConfig } from "next";
import { site } from "./sites";

// Baseline security headers applied to every route.
// frame-ancestors 'none' (and the legacy X-Frame-Options) stop other sites
// from embedding this one; it does not affect the Google Maps iframe we embed.
const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  async redirects() {
    return site.legacyRedirects.map(redirect => ({ ...redirect, permanent: true }));
  },
  async headers() {
    return [{ source: "/(.*)", headers: securityHeaders }];
  },
};

export default nextConfig;
