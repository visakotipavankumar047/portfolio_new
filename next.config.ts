import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['pg-cloudflare'],
  experimental: {
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'eltuklputvpzxgcwssog.supabase.co',
      },
    ],
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
