import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Trailing slashes for consistent URLs
  trailingSlash: false,
  
  // Image optimization settings
  images: {
    formats: ["image/webp", "image/avif"],
  },
};

export default nextConfig;
