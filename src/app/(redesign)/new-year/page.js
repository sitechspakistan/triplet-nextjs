import ScrollStage from "@/components/home/ScrollStage";
import LandingSteps from "@/components/landing/LandingSteps";
import { Booking, Hero, Looks } from "@/components/new-year/Sections";
import Faq from "@/components/service/Faq";
import page from "@/data/new-year";
import { NO_INDEX, pageMetadata } from "@/lib/seo";

// Campaign page: left out of the site navigation, sitemap.xml and search results.
export const metadata = {
  ...pageMetadata({ ...page.seo, path: page.path, image: "/new-year/share.jpg" }),
  robots: NO_INDEX,
};

export default function NewYearPage() {
  return (
    <ScrollStage>
      <Hero {...page.hero} createPath={page.createPath} />
      <Looks {...page.looks} createPath={page.createPath} />
      <LandingSteps {...page.steps} />
      <Faq {...page.faq} cta={{ href: page.createPath, label: "Create yours" }} />
      <Booking {...page.booking} />
    </ScrollStage>
  );
}
