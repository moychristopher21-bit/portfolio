import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Read content/*.md at build time from the server bundle.
  outputFileTracingIncludes: { "/**": ["./content/**/*"] },
};

export default nextConfig;
