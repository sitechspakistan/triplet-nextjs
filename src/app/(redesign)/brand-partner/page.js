import ScrollStage from "@/components/home/ScrollStage";
import BrandBoard from "@/components/landing/BrandBoard";
import BrandMoves from "@/components/landing/BrandMoves";
import BrandPillars from "@/components/landing/BrandPillars";
import BrandShift from "@/components/landing/BrandShift";
import BrandStages from "@/components/landing/BrandStages";
import BrandTeam from "@/components/landing/BrandTeam";
import LandingHero from "@/components/landing/LandingHero";
import LaunchWall from "@/components/landing/LaunchWall";
import ClientLogos from "@/components/pricing/ClientLogos";
import Portfolio from "@/components/pricing/Portfolio";
import ContactSection from "@/components/service/ContactSection";
import Faq from "@/components/service/Faq";
import page from "@/data/landing/brand-partner";
import { CLIENTS } from "@/data/pricing";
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

export default function BrandPartnerPage() {
  const { video, ...hero } = page.hero;
  return (
    <ScrollStage>
      <JsonLd data={schema} />
      <LandingHero {...hero}>
        <BrandBoard video={video} />
      </LandingHero>
      <LaunchWall {...page.wall} />
      <BrandPillars {...page.pillars} />
      <Portfolio id="work" {...page.work} />
      <BrandShift {...page.shift} />
      <ClientLogos {...CLIENTS} />
      <BrandStages {...page.stages} />
      <BrandMoves {...page.moves} />
      <BrandTeam {...page.team} />
      <Faq {...page.faq} cta={{ href: "/book-a-meeting", label: "Book a session" }} />
      <ContactSection {...page.contact} clutch askBudget={false} />
    </ScrollStage>
  );
}
