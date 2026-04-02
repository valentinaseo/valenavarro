import type { NextConfig } from 'next';

const isStatic = process.env.NEXT_EXPORT === 'true';

const nextConfig: NextConfig = {
  // Activa esto solo para exportación estática (Hostinger shared hosting)
  ...(isStatic && { output: 'export' }),
  images: {
    // En exportación estática Next.js no puede optimizar imágenes remotas
    unoptimized: isStatic,
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'seashell-hyena-290200.hostingersite.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'valenavarro.com',
        pathname: '/**',
      },
      {
        protocol: 'https',
        hostname: 'secure.gravatar.com',
        pathname: '/**',
      },
    ],
  },
};

export default nextConfig;
