/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: "https",
        hostname: "cdn.sanity.io",
      },
    ],
  },
  async redirects() {
    return [
      // /info was "Player/Parent Info"; split into /parent-info and /player-info.
      { source: "/info", destination: "/parent-info", permanent: true },
    ];
  },
};

export default nextConfig;
