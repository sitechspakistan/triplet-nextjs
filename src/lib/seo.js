// Everything search engines need that isn't page copy: the public address, the
// list of pages to index, and one helper that builds a page's metadata.
import { SITE_URL } from "@/data/services/shared";

const SITE_NAME = "Creative Triplet";
const SHARE_IMAGE = { url: "/images/share.jpg", width: 1200, height: 630, alt: "Creative Triplet animated videos" };

/** Pages listed in sitemap.xml. Add new public pages here. */
export const INDEXED_PATHS = [
  "/",
  "/services",
  "/services/explainer-videos",
  "/services/app-demo-videos",
  "/services/product-videos",
  "/services/training-videos",
  "/work",
  "/process",
  "/about-us",
  "/reviews",
  "/get-a-quote",
  "/book-a-meeting",
];

/** Keeps a page, and the links on it, out of search results. */
export const NO_INDEX = { index: false, follow: false };

/** Next.js metadata for a page: title, description, canonical address and share cards. */
export function pageMetadata({ title, description, path, image }) {
  const share = image ? { url: image, alt: title } : SHARE_IMAGE;
  return {
    metadataBase: new URL(SITE_URL),
    title: { absolute: title },
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_US",
      title,
      description,
      url: path,
      images: [share],
    },
    twitter: { card: "summary_large_image", title, description, images: [share.url] },
  };
}
