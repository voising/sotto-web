import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  basePath: "/sotto-web",
  trailingSlash: true,
  output: "export",
  images: { unoptimized: true },
};

export default nextConfig;
