import type { NextConfig } from "next";

const nextConfig = {
  // L'ancienne adresse Vercel renvoie définitivement vers le domaine principal
  async redirects() {
    return [
      {
        source: '/:path*',
        has: [{ type: 'host' as const, value: 'portfoliosandjygaudin.vercel.app' }],
        destination: 'https://sandjygaudin.fr/:path*',
        permanent: true,
      },
    ];
  },
  images: {
    unoptimized: true,
    domains: ['localhost'], // Pour le développement
    // OU pour les builds de production :
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'via.placeholder.com',
      },
    ],
  },
  
}

export default nextConfig;