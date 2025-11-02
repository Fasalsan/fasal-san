// next.config.mjs
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ["images.unsplash.com", "cdn.pixabay.com"],
  },
  webpack(config) {
    // Add support for importing PDF files
    config.module.rules.push({
      test: /\.pdf$/i,
      type: 'asset/resource',
    });
    return config;
  },
};

export default nextConfig;
