import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    unoptimized: true,
    remotePatterns: [
      {
        protocol: "https",
        hostname: "one-developers-six.vercel.app",
      },
    ],
  },
};

export default nextConfig;
