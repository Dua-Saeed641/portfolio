import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // open the dev site at 127.0.0.1 or any local network address (LAN, Tailscale) and the scripts still load
  allowedDevOrigins: ["127.0.0.1", "10.*.*.*", "100.*.*.*", "172.*.*.*", "192.168.*.*"],
  cacheComponents: true,
  partialPrefetching: true,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
