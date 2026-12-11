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

export const metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <ScrollStage>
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
