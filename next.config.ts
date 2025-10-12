import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  output: "export",           // ⬅️ enables static HTML export to /out
  images: {
    unoptimized: true,        // ⬅️ disables the image optimizer (required for export)
  },
  trailingSlash: false,       // optional, cleaner URLs
  reactStrictMode: true,      // good practice
};

export default nextConfig;
