/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    unoptimized: true,
  },
  // Note: allowedDevOrigins will be available in future Next.js versions
  // For now, the cross-origin warning can be safely ignored in development
};

export default nextConfig;

