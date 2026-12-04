/** @type {import('next').NextConfig} */
const nextConfig = {
  // A lockfile in the home directory otherwise makes Next guess the wrong root.
  turbopack: { root: import.meta.dirname },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  experimental: {
    // Needed for the 404 page now that (legacy) and (redesign) each have their own root layout.
    globalNotFound: true,
  },
};

export default nextConfig;
