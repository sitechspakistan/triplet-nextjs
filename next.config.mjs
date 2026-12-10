/** @type {import('next').NextConfig} */
const nextConfig = {
  // A lockfile in the home directory otherwise makes Next guess the wrong root.
  turbopack: { root: import.meta.dirname },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // The portfolio moved from /portfolio to /work; keep old links and search results working.
  async redirects() {
    return [
      { source: "/portfolio", destination: "/work", permanent: true },
      // The booking page moved from the misspelled /book-a-metting.
      { source: "/book-a-metting", destination: "/book-a-meeting", permanent: true },
      // The quote page is parked (src/app/(redesign)/_get-a-quote); send old links to the home page form.
      { source: "/get-a-quote", destination: "/#contact", permanent: false },
    ];
  },
  experimental: {
    // Needed for the 404 page now that (legacy) and (redesign) each have their own root layout.
    globalNotFound: true,
  },
};

export default nextConfig;
