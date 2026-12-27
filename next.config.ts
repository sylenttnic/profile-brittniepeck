import type { NextConfig } from "next";

// Set by the deploy workflow: "/<repo-name>" on github.io,
// empty once a custom domain is configured. Empty for local development.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
