import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",
  // GitHub Pages has no server, so the Next image optimizer cannot run.
  images: { unoptimized: true },
  // Emits `about/index.html` instead of `about.html`, which Pages resolves
  // correctly for both `/about` and `/about/`.
  trailingSlash: true,
  reactStrictMode: true,
};

export default nextConfig;
