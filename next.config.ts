import type { NextConfig } from "next";

// Static export for GitHub Pages. The site lives at
// https://moychristopher21-bit.github.io/portfolio, so every path starts with /portfolio.
// Set NEXT_PUBLIC_BASE_PATH="" when serving from a custom domain or the root.
const basePath = process.env.NEXT_PUBLIC_BASE_PATH ?? "/portfolio";

const nextConfig: NextConfig = {
  output: "export",
  basePath,
  trailingSlash: true,
  images: { unoptimized: true },
  env: { NEXT_PUBLIC_BASE_PATH: basePath },
};

export default nextConfig;
