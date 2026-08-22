/** @type {import('next').NextConfig} */
const nextConfig = {
  output: 'export',          // ← isso faz o static export!
  images: {
    unoptimized: true,       // obrigatório pra export estático (sem Image Optimization server-side)
  },
  // Opcional: se for deploy em subpath (ex: github.io/meu-repo)
  // assetPrefix: '/meu-repo/',
  // basePath: '/meu-repo',
};

export default nextConfig;