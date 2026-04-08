import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "images.unsplash.com",
      },
      {
        protocol: "https",
        hostname: "avatars.githubusercontent.com",
      },
      {
        protocol: "https",
        hostname: "droplr.com",
      },
    ],
  },
  // allow dev server access from local network
  // @ts-ignore - allowedDevOrigins is valid in Next.js 14+ configurations
  allowedDevOrigins: ["192.168.29.9"]
};

export default nextConfig;
