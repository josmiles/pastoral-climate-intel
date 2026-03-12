/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['pcip.ke', 'api.pcip.ke'],
  },
  async rewrites() {
    return [
      {
        source: '/api/v1/:path*',
        destination: `${process.env.BACKEND_URL || 'http://localhost:4000'}/api/v1/:path*`,
      },
    ];
  },
  // Enable compression
  compress: true,
};

module.exports = nextConfig;
