/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    // 90 is for large photos of people; see `quality` in components/ui/Photo.js.
    qualities: [75, 90],
    // Photography is served from the current wust.edu until it is moved into /public.
    remotePatterns: [
      { protocol: "https", hostname: "wust.edu", pathname: "/uploads/**" },
      { protocol: "https", hostname: "wust.edu", pathname: "/assets/**" },
    ],
  },
};

export default nextConfig;
