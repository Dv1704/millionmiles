/** @type {import('next').NextConfig} */
const nextConfig = {
  allowedDevOrigins: ['192.168.0.125'],
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**.carsensor.net',
      },
      {
        protocol: 'https',
        hostname: '**.ccsrpcma.carsensor.net',
      },
      {
        protocol: 'https',
        hostname: '**.cloudfront.net',
      },
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
    ],
  },
};

export default nextConfig;
