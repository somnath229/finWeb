/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,

  trailingSlash: true,
  images: {
    unoptimized: true,
  }, 
  eslint:{
    ignoreFuringBuilds:true,
  }

}

module.exports = nextConfig
