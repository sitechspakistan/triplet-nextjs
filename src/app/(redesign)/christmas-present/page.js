import GiftHero from "@/components/christmas-gift/GiftHero";
import page from "@/data/christmas-gift";
import { NO_INDEX, pageMetadata } from "@/lib/seo";

// Campaign page: /christmas-gift with only the video tool. Left out of the site
// navigation, sitemap.xml and search results.
export const metadata = {
  ...pageMetadata({
    title: "Christmas Present | A Free Christmas Video for Your Brand",
    description: page.seo.description,
    path: "/christmas-present",
  }),
  robots: NO_INDEX,
};

export default function ChristmasPresentPage() {
  return <GiftHero tag="A Christmas present from Creative Triplet" bookHref="/book-a-meeting" />;
}
