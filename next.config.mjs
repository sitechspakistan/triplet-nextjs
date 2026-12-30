/** @type {import('next').NextConfig} */
const nextConfig = {
  // A lockfile in the home directory otherwise makes Next guess the wrong root.
  turbopack: { root: import.meta.dirname },
  images: {
    formats: ["image/avif", "image/webp"],
  },
  // Addresses from the old site; keep its links and search results working.
  async redirects() {
    return [
      { source: "/portfolio/:path*", destination: "/work", permanent: true },
      { source: "/portfolio-category/:path*", destination: "/work", permanent: true },
      { source: "/type/:path*", destination: "/work", permanent: true },
      // Service pages used to sit at the top level.
      {
        source: "/:slug(explainer-videos|app-demo-videos|product-videos|training-videos)",
        destination: "/services/:slug",
        permanent: true,
      },
      { source: "/homepage", destination: "/", permanent: true },
      // The booking page moved from the misspelled /book-a-metting.
      { source: "/book-a-metting", destination: "/book-a-meeting", permanent: true },
      // The Christmas campaign is archived (see src/app/(redesign)/_archive). Temporary, because
      // the pages may return next year. Our private /christmas-gift/workshop stays.
      {
        source: "/:slug(christmas-gift|christmas-present|free-christmas-present)",
        destination: "/new-year",
        permanent: false,
      },
    ];
  },
  // The form emails embed the logo, so ship the file with those server functions.
  outputFileTracingIncludes: {
    "/api/**": ["./public/images/email-logo.png"],
  },
  experimental: {
    // Needed for the 404 page now that (legacy) and (redesign) each have their own root layout.
    globalNotFound: true,
  },
};

export default nextConfig;
