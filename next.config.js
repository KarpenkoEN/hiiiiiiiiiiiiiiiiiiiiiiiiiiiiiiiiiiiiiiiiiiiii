/** @type {import('next').NextConfig} */
const nextConfig = {
  experimental: {
    // Next.js 14 — Prisma and bcryptjs must run server-side only
    serverComponentsExternalPackages: ['@prisma/client', 'bcryptjs'],
  },

  images: {
    formats: ['image/avif', 'image/webp'],
    minimumCacheTTL: 60 * 60 * 24 * 30,
    deviceSizes:  [640, 750, 828, 1080, 1200, 1920],
    imageSizes:   [16, 32, 48, 64, 96, 128, 192, 256],
  },

  compress: true,
  reactStrictMode: true,
}

module.exports = nextConfig
