import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  // hoodie-aqua-green was renamed to hoodie-white on 2026-08-10. Any link the
  // client already shared points at the old id.
  async redirects() {
    return [
      {
        source: "/product/hoodie-aqua-green",
        destination: "/product/hoodie-white",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
