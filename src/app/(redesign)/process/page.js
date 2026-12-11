import Reviews from "@/components/home/Reviews";
import ScrollStage from "@/components/home/ScrollStage";
import ProcessHero from "@/components/process/ProcessHero";
import ProcessPromises from "@/components/process/ProcessPromises";
import ProcessTimeline from "@/components/process/ProcessTimeline";
import ContactSection from "@/components/service/ContactSection";
import Faq from "@/components/service/Faq";
import { STUDIO } from "@/data/services";
import processPage from "@/data/process";
import { JsonLd, pageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...processPage.seo, path: "/process" });

export default function ProcessPage() {
  const { hero, steps, promises, faq, contact } = processPage;

  return (
    <ScrollStage>
      <JsonLd
        data={pageSchema({
          ...processPage.seo,
          path: "/process",
          crumbs: [{ name: "Process", path: "/process" }],
          faq: faq.items,
        })}
      />
      <ProcessHero {...hero} steps={steps} />
      <ProcessTimeline steps={steps} />
      <ProcessPromises items={promises} />
      <Reviews clutchHref={STUDIO.clutch} />
      <Faq {...faq} />
      <ContactSection {...contact} service="Not sure yet" />
    </ScrollStage>
  );
}
