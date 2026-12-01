import type { NextConfig } from "next";
import path from "path";

const nextConfig: NextConfig = {
  devIndicators: false,
  // Pin the project root: a stray lockfile in the home folder made Turbopack watch the wrong root (stale CSS in dev).
  turbopack: { root: path.join(__dirname) },
  images: {
    dangerouslyAllowSVG: true,
    contentDispositionType: "attachment",
    contentSecurityPolicy: "default-src 'self'; img-src 'self' data:; script-src 'none'; sandbox;",
  },
};

export default nextConfig;
