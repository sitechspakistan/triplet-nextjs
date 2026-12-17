import { SITE_URL } from "@/data/services/shared";

/**
 * /robots.txt. Pages we don't want in Google (the /option pages, the landing
 * pages and /thank-you) carry a "noindex" tag instead of being blocked here: Google has to be able to
 * open a page to see that tag.
 */
export default function robots() {
  return {
    rules: { userAgent: "*", allow: "/", disallow: "/api/" },
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
