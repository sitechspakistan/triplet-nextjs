import Reviews from "@/components/home/Reviews";
import ScrollStage from "@/components/home/ScrollStage";
import ProcessHero from "@/components/process/ProcessHero";
import ProcessPromises from "@/components/process/ProcessPromises";
import ProcessTimeline from "@/components/process/ProcessTimeline";
import ContactSection from "@/components/service/ContactSection";
import Faq from "@/components/service/Faq";
import { STUDIO } from "@/data/services";
import processPage from "@/data/process";

export const metadata = {
  title: { absolute: processPage.seo.title },
  description: processPage.seo.description,
  alternates: { canonical: "/process" },
  openGraph: { title: processPage.seo.title, description: processPage.seo.description, url: "/process" },
};

export default function ProcessPage() {
  const { hero, steps, promises, faq, contact } = processPage;

  return (
    <ScrollStage>
      <ProcessHero {...hero} steps={steps} />
      <ProcessTimeline steps={steps} />
      <ProcessPromises items={promises} />
      <Reviews clutchHref={STUDIO.clutch} />
      <Faq {...faq} />
      <ContactSection {...contact} service="Not sure yet" />
    </ScrollStage>
  );
}
