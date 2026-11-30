import createMDX from '@next/mdx';
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  reactStrictMode: true,
  pageExtensions: ['js', 'jsx', 'md', 'mdx', 'ts', 'tsx'],
  // Empaquetar next-mdx-remote para que use la misma copia de React que Next.
  // Sin esto, en desarrollo se carga como externo y MDXRemote falla con
  // "Cannot read properties of null (reading 'useState')".
  transpilePackages: ['next-mdx-remote'],
  images: {
    qualities: [75, 100],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'img.luislh.dev',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
    ],
  },
};

const withMDX = createMDX({
  options: {
    // Los plugins se pasan por nombre (string) para que las opciones sean serializables,
    // requisito de Turbopack (empaquetador por defecto desde Next 16)
    remarkPlugins: ['remark-gfm'],
    rehypePlugins: ['rehype-slug'],
  },
});

export default withMDX(nextConfig);
