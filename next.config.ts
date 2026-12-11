import type { NextConfig } from 'next';

/**
 * Pages render per request against the Mithilangan API (see src/lib/api.ts), so builds never depend on a running backend.
 * Cache Components is left off deliberately: content freshness is controlled by fetch revalidation (30 s).
 */
const nextConfig: NextConfig = {
  cacheComponents: false,
  poweredByHeader: false,
  turbopack: {
    rules: {
      '*.css': { loaders: ['@tailwindcss/turbopack'], as: '*.css' },
    },
  },
  images: {
    // Documentary images are hot-linked from Wikimedia Commons with credits; uploaded media come from the API/storage host.
    unoptimized: true,
  },
  async headers() {
    return [{
      source: '/(.*)',
      headers: [
        { key: 'X-Content-Type-Options', value: 'nosniff' },
        { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
        { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
        { key: 'Permissions-Policy', value: 'camera=(), microphone=(), geolocation=()' },
      ],
    }];
  },
};

export default nextConfig;
