import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  allowedDevOrigins: ["192.168.1.14", "192.168.0.168"],
  poweredByHeader: false,
  compress: true,
  images: {
    formats: ["image/avif", "image/webp"],
    remotePatterns: [
      {
        protocol: "https",
        hostname: "sanmohosting.testorbis.com",
        pathname: "/storage/uploads/**",
      },
    ],
  },
};

export default nextConfig;
