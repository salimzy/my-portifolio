import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  /* config options here */
   images: {
    remotePatterns: [
      {
    protocol: 'https',
        hostname: 'i.ibb.co',
        port: '',
        pathname: '/**',
        search: '',
        // https:///LXqPCT4Z/deepseek-svg-20260801-835f4e.png
      },
      ],
    },
};

export default nextConfig;
