import type { NextConfig } from "next";
import os from "node:os";

/** LAN hostnames so iPhone can load `/_next` client JS during `next dev`. */
function lanDevOrigins(): string[] {
  const hosts = new Set<string>();

  for (const nets of Object.values(os.networkInterfaces())) {
    for (const net of nets ?? []) {
      if (net.family !== "IPv4" || net.internal) continue;
      hosts.add(net.address);
    }
  }

  return [...hosts];
}

const nextConfig: NextConfig = {
  // Without this, opening http://192.168.x.x:3000 on iPhone blocks client
  // bundles / HMR — HTML loads but Lenis never hydrates.
  allowedDevOrigins: lanDevOrigins(),
  experimental: {
    agentFeedback: true,
  },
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
