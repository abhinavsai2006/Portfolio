import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {},
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      lightningcss: false,
    };
    return config;
  },
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
