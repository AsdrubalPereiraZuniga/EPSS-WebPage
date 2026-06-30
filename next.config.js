/** @type {import('next').NextConfig} */
const nextConfig = {
    experimental: {
      serverComponentsExternalPackages: ['sequelize'],
    },
    images: {
      domains: ['res.cloudinary.com'],
    },
  };
  
  export default nextConfig;
  