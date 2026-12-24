import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  // Araç fotoğrafları 90 kalitede verilir, gerisi 75
  images: { qualities: [75, 90] },
  turbopack: { root: import.meta.dirname },
  redirects: async () => [{ source: "/hakkimizda", destination: "/kurumsal", permanent: true }],
  headers: async () => [{ source: "/(.*)", headers: securityHeaders }],
};

export default nextConfig;
