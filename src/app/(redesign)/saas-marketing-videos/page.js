import VimeoLoop from "@/components/classic/VimeoLoop";
import ScrollStage from "@/components/home/ScrollStage";
import landing from "@/components/landing/Landing.module.css";
import LandingHero from "@/components/landing/LandingHero";
import LandingSteps from "@/components/landing/LandingSteps";
import LaunchBoard from "@/components/landing/LaunchBoard";
import StudyFilms from "@/components/landing/StudyFilms";
import Portfolio from "@/components/pricing/Portfolio";
import ContactSection from "@/components/service/ContactSection";
import Faq from "@/components/service/Faq";
import page from "@/data/landing/saas-marketing";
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

export default function SaasMarketingVideosPage() {
  const { video, ...hero } = page.hero;
  return (
    <ScrollStage>
      <JsonLd data={schema} />
      <LandingHero {...hero} centered>
        <VimeoLoop
          video={video}
          title={video.title}
          sizes="(max-width: 1100px) 100vw, 1040px"
          className={landing.reel}
        />
      </LandingHero>
      <Portfolio id="work" {...page.work} />
      <LaunchBoard {...page.launch} />
      <StudyFilms {...page.study} />
      <LandingSteps {...page.steps} />
      <Faq {...page.faq} cta={{ href: "/book-a-meeting", label: "Book a session" }} />
      <ContactSection {...page.contact} clutch askBudget={false} />
    </ScrollStage>
  );
}
