import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    root: path.resolve("."),
  },
  agentRules: false,
  async redirects() {
    return [
      {
        source: "/pay2own.apk",
        destination: "https://android.pay2own.app/pay2own.apk",
        permanent: false,
      },
    ];
  },
};

export default nextConfig;
