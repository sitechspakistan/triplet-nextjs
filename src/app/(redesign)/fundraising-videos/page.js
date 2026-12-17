import ScrollStage from "@/components/home/ScrollStage";
import FundingRounds from "@/components/landing/FundingRounds";
import LandingHero from "@/components/landing/LandingHero";
import LandingSteps from "@/components/landing/LandingSteps";
import PitchTimeline from "@/components/landing/PitchTimeline";
import RaiseSteps from "@/components/landing/RaiseSteps";
import VideoStack from "@/components/pricing/VideoStack";
import ContactSection from "@/components/service/ContactSection";
import Faq from "@/components/service/Faq";
import page from "@/data/landing/fundraising";
import { JsonLd, pageSchema } from "@/lib/schema";
import { NO_INDEX, pageMetadata } from "@/lib/seo";

// Landing page: left out of the site navigation, sitemap.xml and search results.
export const metadata = { ...pageMetadata({ ...page.seo, path: page.path }), robots: NO_INDEX };

const schema = pageSchema({
  ...page.seo,
  path: page.path,
  crumbs: [{ name: page.name, path: page.path }],
  faq: page.faq.items,
});

export default function FundraisingVideosPage() {
  const { videos, ...hero } = page.hero;
  return (
    <ScrollStage>
      <JsonLd data={schema} />
      <LandingHero {...hero}>
        <VideoStack videos={videos} label="Videos we made for funded startups" />
      </LandingHero>
      <FundingRounds {...page.rounds} />
      <PitchTimeline {...page.pitch} />
      <RaiseSteps {...page.uses} />
      <LandingSteps {...page.steps} />
      <Faq {...page.faq} cta={{ href: "/book-a-meeting", label: "Book a session" }} />
      <ContactSection {...page.contact} clutch askBudget={false} />
    </ScrollStage>
  );
}
