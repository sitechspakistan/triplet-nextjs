// The home page in a light theme, with a switch back to dark. Kept for
// comparison alongside the live home page, so it stays out of search results.
import ScrollStage from "@/components/home/ScrollStage";
import Reviews from "@/components/home/Reviews";
import ClosingCta from "@/components/home/ClosingCta";
import Faq from "@/components/service/Faq";
import ContactSection from "@/components/service/ContactSection";
import ClassicHero from "@/components/classic/ClassicHero";
import ClassicProjects from "@/components/classic/ClassicProjects";
import { ClassicCases, ClassicClients, ClassicSteps, ClassicUseCases } from "@/components/classic/ClassicSections";
import ThemeScope from "@/components/theme/ThemeScope";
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
import { NO_INDEX } from "@/lib/seo";
import s from "@/components/classic/Classic.module.css";

export const metadata = {
  title: "Creative Triplet | Light theme preview",
  alternates: { canonical: "/" },
  robots: NO_INDEX,
};

export default function HomeOptionThree() {
  return (
    <ThemeScope initial="light">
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
    </ThemeScope>
  );
}
