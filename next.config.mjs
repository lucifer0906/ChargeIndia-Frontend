/** @type {import('next').NextConfig} */
const nextConfig = {
  eslint: {
    ignoreDuringBuilds: true,
  },
  typescript: {
    ignoreBuildErrors: true,
  },
  images: {
    unoptimized: true,
  },
  // Force dynamic rendering for all pages
  experimental: {
    forceSwcTransforms: true,
  },
  // Disable static optimization
  trailingSlash: false,
  output: undefined,
}

export default nextConfig
