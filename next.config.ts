import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "placehold.co",
      },
      {
        protocol: "https",
        hostname: "images.pexels.com",
      },
    ],
    // The Next.js image optimizer fetches remote images server-side, which hits
    // the same network block as our other server-side tooling even though the
    // browser can reach these CDNs directly. Serve images unoptimized to avoid
    // proxying through that broken server-side fetch.
    unoptimized: true,
  },
};

export default nextConfig;
