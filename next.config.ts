import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // Configuration for the App Router
  experimental: {
    // appDir: true, // Next.js 13+ 默认启用 App Router，无需此配置
  },
  // 解决工作区根目录检测警告
  outputFileTracingRoot: __dirname,
};

export default nextConfig;
