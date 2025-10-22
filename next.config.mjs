/** @type {import('next').NextConfig} */
const nextConfig = {
  /* config options here */
  reactStrictMode: true,
  webpack: (config) => {
    // CSS işleme için optimizasyonlar yapabiliriz
    return config;
  },
};

export default nextConfig;
