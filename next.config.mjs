/** @type {import('next').NextConfig} */
const nextConfig = {
  // 静态导出，部署到 Cloudflare Pages
  output: 'export',
  images: {
    unoptimized: true,
  },
};

export default nextConfig;
