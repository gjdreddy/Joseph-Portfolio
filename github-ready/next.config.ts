import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  images: {
    // Allow unoptimized or optimized local images seamlessly (including GIFs/AVIFs from public/assets)
    formats: ["image/avif", "image/webp"],
    unoptimized: false,
  },
  reactStrictMode: true,
};

export default nextConfig;
