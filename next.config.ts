import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  serverExternalPackages: ['pg-cloudflare'],
  experimental: {
    serverActions: {
      bodySizeLimit: '50mb',
    },
  },
};

export default nextConfig;

import('@opennextjs/cloudflare').then(m => m.initOpenNextCloudflareForDev());
