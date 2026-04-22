import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      {
        source: "/:path*",
        destination: "https://vehicleexpertwitness.net/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
