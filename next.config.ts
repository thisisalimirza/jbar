import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  transpilePackages: ["@brask/site-editor"],
  images: {
    remotePatterns: [
      { protocol: "https", hostname: "cdn.sanity.io", pathname: "/images/**" },
      {
        protocol: "https",
        hostname: "jbaratcolt.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
