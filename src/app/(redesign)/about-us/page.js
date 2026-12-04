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

export const metadata = {
  title: { absolute: about.seo.title },
  description: about.seo.description,
  alternates: { canonical: "/about-us" },
  openGraph: { title: about.seo.title, description: about.seo.description, url: "/about-us" },
};

export default function AboutPage() {
  return (
    <ScrollStage>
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
