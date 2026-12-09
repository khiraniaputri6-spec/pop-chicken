// pop-chicken/frontend/next.config.js
/** @type {import('next').NextConfig} */
const nextConfig = {
  reactStrictMode: true,
  images: {
    domains: ['localhost'], // allow local image loading; adjust for production CDN
  },
};

module.exports = nextConfig;
