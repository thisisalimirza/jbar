import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "jbaratcolt.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
