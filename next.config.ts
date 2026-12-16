import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Set JBAR_PREVIEW_NOINDEX=1 on the public preview project (jbar-preview) only,
  // so the preview isn't indexed. Production does not set it.
  async headers() {
    if (process.env.JBAR_PREVIEW_NOINDEX !== "1") return [];
    return [
      {
        source: "/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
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
