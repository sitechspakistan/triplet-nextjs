// Home page: the original creativetriplet.com home page, rebuilt with the new
// header/footer, reviews, FAQs, closing CTA and contact form.
// The redesigned home page that used to live here is kept at /option-1.
import ScrollStage from "@/components/home/ScrollStage";
import Reviews from "@/components/home/Reviews";
import ClosingCta from "@/components/home/ClosingCta";
import Faq from "@/components/service/Faq";
import ContactSection from "@/components/service/ContactSection";
import ClassicHero from "@/components/classic/ClassicHero";
import ClassicProjects from "@/components/classic/ClassicProjects";
import { ClassicCases, ClassicClients, ClassicSteps, ClassicUseCases } from "@/components/classic/ClassicSections";
import {
  CLASSIC_CASES,
  CLASSIC_CLIENTS,
  CLASSIC_HERO,
  CLASSIC_PROJECTS,
  CLASSIC_STEPS,
  CLASSIC_USE_CASES,
} from "@/data/classic-home";
import { STUDIO } from "@/data/services";
import overview from "@/data/services/overview";
import s from "@/components/classic/Classic.module.css";
import { JsonLd, pageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const seo = {
  title: "Explainer Video Company for Startups & Brands | Creative Triplet",
  description:
    "Creative Triplet makes custom animated explainer videos for startups and global brands. Script to final video in 3 to 4 weeks. Rated 5.0 on Clutch.",
};

export const metadata = pageMetadata({ ...seo, path: "/" });

export default function HomePage() {
  return (
    <ScrollStage>
      <JsonLd data={pageSchema({ ...seo, path: "/", faq: overview.faq.items })} />
      <ClassicHero {...CLASSIC_HERO} />
      <ClassicUseCases {...CLASSIC_USE_CASES} />
      <Reviews clutchHref={STUDIO.clutch} />
      <ClassicProjects {...CLASSIC_PROJECTS} />
      <ClassicClients {...CLASSIC_CLIENTS} />
      <ClassicSteps steps={CLASSIC_STEPS} />
      <ClassicCases items={CLASSIC_CASES} />
      <div className={s.closing}>
        <Faq {...overview.faq} />
        <ClosingCta />
        <ContactSection {...overview.contact} service="Not sure yet" />
      </div>
    </ScrollStage>
  );
}
