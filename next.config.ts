import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  experimental: {
  },
  webpack: (config) => {
    config.resolve.alias = {
      ...config.resolve.alias,
      lightningcss: false, // Disable lightningcss resolution
    };
    return config;
  },
  output: 'export',
};

export default nextConfig;

module.exports = {
  output: 'export',
}
