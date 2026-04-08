import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    domains: ["images.unsplash.com", "droplr.com"],
  },

  // allow dev server access from local network
  // @ts-ignore - allowedDevOrigins is valid in Next.js 14+ configurations
  allowedDevOrigins: ["192.168.29.9"]
};

export default nextConfig;
