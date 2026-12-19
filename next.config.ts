// Static export for the IEEE Apache host (FTP deploy via GitHub Actions).
// `next build` writes plain HTML/CSS/JS to ./out — no Node.js runs on the server.
// HTTP security headers + clean URLs live in public/.htaccess (copied into ./out).

import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  output: 'export',
  trailingSlash: false,
  poweredByHeader: false,
  images: {
    unoptimized: true,
  },
  sassOptions: {
    silenceDeprecations: ['legacy-js-api'],
  },
};

export default nextConfig;
