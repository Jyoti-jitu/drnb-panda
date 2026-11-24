import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  reactStrictMode: true,
  images: {
    formats: ["image/webp"],
  },
  async headers() {
    return [
      { source: "/admin/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/api/:path*", headers: [
        { key: "X-Robots-Tag", value: "noindex, nofollow, nosnippet" },
        { key: "Cache-Control", value: "private, no-store" },
      ] },
    ];
  },
  outputFileTracingRoot: path.join(__dirname),
};

export default nextConfig;
