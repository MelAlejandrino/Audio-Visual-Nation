import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // AVN's WordPress media library is the asset source of record (docs/inventory.md).
    // Nothing is copied into the repo; next/image fetches and optimizes on demand.
    remotePatterns: [
      {
        protocol: "https",
        hostname: "audiovisualnation.com",
        pathname: "/wp-content/uploads/**",
      },
    ],
  },
};

export default nextConfig;
