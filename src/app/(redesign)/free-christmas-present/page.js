import ChristmasPresent from "@/components/christmas-gift/ChristmasPresent";
import GiftHero from "@/components/christmas-gift/GiftHero";
import page from "@/data/free-christmas-present";
import { NO_INDEX, pageMetadata } from "@/lib/seo";

// Campaign page: left out of the site navigation, sitemap.xml and search results.
export const metadata = { ...pageMetadata({ ...page.seo, path: page.path }), robots: NO_INDEX };

export default function FreeChristmasPresentPage() {
  return <GiftHero {...page.hero} Tool={ChristmasPresent} bookHref="/book-a-meeting" />;
}
