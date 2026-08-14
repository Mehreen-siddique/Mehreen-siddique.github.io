// /** @type {import('next').NextConfig} */
// const nextConfig = {
//   reactStrictMode: true,
// }

// module.exports = nextConfig

/** @type {import('next').NextConfig} */
const nextConfig = {
  // ESLint build errors ignore karne ke liye
  eslint: {
    ignoreDuringBuilds: true,
  },
  // TypeScript errors ignore karne ke liye during build
  typescript: {
    ignoreBuildErrors: true,
  },
  // Static HTML export enable karne ke liye
  output: 'export',
  images: {
    unoptimized: true, // GitHub Pages static image optimization ke liye
  },
};

export default nextConfig;