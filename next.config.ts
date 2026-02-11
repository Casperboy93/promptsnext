/**
 * Next.js configuration enabling remote images from ImageKit.
 */
import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "ik.imagekit.io",
        pathname: "/palladium/**",
      },
    ],
  },
};

export default nextConfig;
