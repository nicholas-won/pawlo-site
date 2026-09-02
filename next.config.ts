import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Consolidate the www mirror onto the apex domain (canonical host).
      {
        source: "/:path*",
        has: [{ type: "host", value: "www.getpawlo.app" }],
        destination: "https://getpawlo.app/:path*",
        permanent: true,
      },
      { source: "/prelaunch", destination: "/", permanent: true },
      { source: "/launch", destination: "/", permanent: true },
      // Consolidated into the "sync pet care with your partner" pillar
      // (two posts were competing for "shared pet care app").
      {
        source: "/blog/best-pet-care-apps-2026",
        destination: "/blog/best-shared-pet-care-apps-couples-2026",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
