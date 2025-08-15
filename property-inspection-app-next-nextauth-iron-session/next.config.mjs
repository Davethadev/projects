/** @type {import('next').NextConfig} */
const nextConfig = {
  output: "export",
  assetPrefix: "/out",
  basePath: "/out", // USE THIS WHEN BUILDING THE STATIC PAGE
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
