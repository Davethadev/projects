/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "api.inspectorpro.ng",
        port: "",
        pathname: "/api/storage/**",
      },
    ],
  },
};

export default nextConfig;
