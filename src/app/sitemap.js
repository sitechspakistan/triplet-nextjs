import { SITE_URL } from "@/data/services/shared";
import { INDEXED_PATHS } from "@/lib/seo";

/** /sitemap.xml */
export default function sitemap() {
  return INDEXED_PATHS.map((path) => ({ url: path === "/" ? SITE_URL : `${SITE_URL}${path}` }));
}
