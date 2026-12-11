import AboutHero from "@/components/about/AboutHero";
import AboutStory from "@/components/about/AboutStory";
import AboutValues from "@/components/about/AboutValues";
import Process from "@/components/home/Process";
import Reviews from "@/components/home/Reviews";
import ScrollStage from "@/components/home/ScrollStage";
import ContactSection from "@/components/service/ContactSection";
import Faq from "@/components/service/Faq";
import { STUDIO } from "@/data/services";
import about from "@/data/about";
import { JsonLd, pageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...about.seo, path: "/about-us" });

export default function AboutPage() {
  return (
    <ScrollStage>
      <JsonLd
        data={pageSchema({
          ...about.seo,
          path: "/about-us",
          type: "AboutPage",
          crumbs: [{ name: "About us", path: "/about-us" }],
          faq: about.faq.items,
        })}
      />
      <AboutHero {...about.hero} stats={about.stats} />
      <AboutStory {...about.story} />
      {/* "One C. Three strokes. Our whole process." (moved here from the home page) */}
      <Process />
      <AboutValues {...about.values} />
      <Reviews clutchHref={STUDIO.clutch} />
      <Faq {...about.faq} />
      <ContactSection {...about.contact} service="Not sure yet" />
    </ScrollStage>
  );
}
