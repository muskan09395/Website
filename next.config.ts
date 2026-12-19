import type { NextConfig } from 'next';

const config: NextConfig = {
  output: 'export', // plain HTML files in /out, no server needed
  trailingSlash: true,
  images: { unoptimized: true },
};

export default config;
