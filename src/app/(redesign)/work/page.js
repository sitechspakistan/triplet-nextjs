// Case studies ("Nothing moves in a straight line…") hidden on inner pages for now.
// import CaseStudies from "@/components/home/CaseStudies";
import Reviews from "@/components/home/Reviews";
import ScrollStage from "@/components/home/ScrollStage";
import ContactSection from "@/components/service/ContactSection";
import WorkGallery from "@/components/work/WorkGallery";
import WorkHero from "@/components/work/WorkHero";
import { STUDIO } from "@/data/services";
import workPage from "@/data/work";

export const metadata = {
  title: { absolute: workPage.seo.title },
  description: workPage.seo.description,
  alternates: { canonical: "/work" },
  openGraph: { title: workPage.seo.title, description: workPage.seo.description, url: "/work" },
};

export default function WorkPage() {
  const { hero, gallery, contact } = workPage;

  return (
    <ScrollStage>
      <WorkHero {...hero} />
      <WorkGallery {...gallery} />
      {/* <CaseStudies /> */}
      <Reviews clutchHref={STUDIO.clutch} />
      <ContactSection {...contact} service="Not sure yet" />
    </ScrollStage>
  );
}
