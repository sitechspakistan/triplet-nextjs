import Hero from "@/components/home/Hero";
import BouncingBall from "@/components/home/BouncingBall";
import CaseStudies from "@/components/home/CaseStudies";
import ClosingCta from "@/components/home/ClosingCta";
import LeadKit from "@/components/home/LeadKit";
import Reviews from "@/components/home/Reviews";
import ScrollStage from "@/components/home/ScrollStage";
import ContactSection from "@/components/service/ContactSection";
import overview from "@/data/services/overview";
import ClientWall from "@/components/option2/ClientWall";
import FeaturedProjects from "@/components/option2/FeaturedProjects";
import HowWeWork from "@/components/option2/HowWeWork";
import ShowreelChips from "@/components/option2/ShowreelChips";
import UseCases from "@/components/option2/UseCases";
import { CLIENTS, COLOR_BACKERS, HERO_CHIPS, HOW_WE_WORK, PROJECTS, USE_CASES } from "@/data/option-2";
import { NO_INDEX } from "@/lib/seo";

// A second take on the home page, kept alongside the current one for comparison.
// Never shown in search results.
export const metadata = { robots: NO_INDEX };

export default function HomeOptionTwo() {
  return (
    <ScrollStage>
      <Hero overlay={<ShowreelChips chips={HERO_CHIPS} />} backers={COLOR_BACKERS} />
      <BouncingBall />
      <UseCases {...USE_CASES} />
      <FeaturedProjects {...PROJECTS} />
      <ClientWall {...CLIENTS} />
      <HowWeWork {...HOW_WE_WORK} />
      <CaseStudies />
      <Reviews />
      <LeadKit />
      <ClosingCta />
      <ContactSection {...overview.contact} service="Not sure yet" />
    </ScrollStage>
  );
}
