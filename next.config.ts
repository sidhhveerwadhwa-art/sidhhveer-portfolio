import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  productionBrowserSourceMaps: false,
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
