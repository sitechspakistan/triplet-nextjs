// Case studies ("Nothing moves in a straight line…") hidden on inner pages for now.
// import CaseStudies from "@/components/home/CaseStudies";
import Reviews from "@/components/home/Reviews";
import ScrollStage from "@/components/home/ScrollStage";
import ContactSection from "@/components/service/ContactSection";
import WorkGallery from "@/components/work/WorkGallery";
import WorkHero from "@/components/work/WorkHero";
import { STUDIO } from "@/data/services";
import workPage from "@/data/work";
import { JsonLd, pageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...workPage.seo, path: "/work" });

export default function WorkPage() {
  const { hero, gallery, contact } = workPage;

  return (
    <ScrollStage>
      <JsonLd
        data={pageSchema({
          ...workPage.seo,
          path: "/work",
          type: "CollectionPage",
          crumbs: [{ name: "Work", path: "/work" }],
        })}
      />
      <WorkHero {...hero} />
      <WorkGallery {...gallery} />
      {/* <CaseStudies /> */}
      <Reviews clutchHref={STUDIO.clutch} />
      <ContactSection {...contact} service="Not sure yet" />
    </ScrollStage>
  );
}
