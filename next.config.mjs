/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // Photography is served from the current wust.edu until it is moved into /public.
    remotePatterns: [
      { protocol: "https", hostname: "wust.edu", pathname: "/uploads/**" },
      { protocol: "https", hostname: "wust.edu", pathname: "/assets/**" },
    ],
  },
};

export default nextConfig;
