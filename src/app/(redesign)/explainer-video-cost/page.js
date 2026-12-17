import ScrollStage from "@/components/home/ScrollStage";
import Reviews from "@/components/home/Reviews";
import Plans from "@/components/pricing/Plans";
import DetailsModal from "@/components/pricing/DetailsModal";
import Portfolio from "@/components/pricing/Portfolio";
import { ComparePlansTable, VersusTable } from "@/components/pricing/PricingDetails";
import PricingHero from "@/components/pricing/PricingHero";
import ContactSection from "@/components/service/ContactSection";
import Faq from "@/components/service/Faq";
import { STUDIO } from "@/data/services";
import {
  ANNUAL_MONTHS,
  COMPARE,
  CONTACT,
  ENTERPRISE,
  FAQ,
  HERO,
  PLANS,
  PORTFOLIO,
  SEO,
  SINGLE,
  TERMS,
  VERSUS,
} from "@/data/pricing";
import { JsonLd, pageSchema, pricingSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/explainer-video-cost";

// Email landing page: deliberately not linked from the site navigation.
export const metadata = pageMetadata({ ...SEO, path: PATH });

const schema = pageSchema({
  ...SEO,
  path: PATH,
  crumbs: [{ name: "Explainer video cost", path: PATH }],
  faq: FAQ.items,
  extra: [
    pricingSchema({
      path: PATH,
      description: SEO.description,
      plans: PLANS,
      singlePrice: Number(SINGLE.price.replace(/\D/g, "")),
    }),
  ],
});

export default function ExplainerVideoCostPage() {
  return (
    <ScrollStage>
      <JsonLd data={schema} />
      <PricingHero {...HERO} />
      <Portfolio {...PORTFOLIO} />
      <Plans plans={PLANS} annualMonths={ANNUAL_MONTHS} enterprise={ENTERPRISE} terms={TERMS} single={SINGLE}>
        <DetailsModal label="Compare the plans" title="Compare the plans">
          <ComparePlansTable plans={PLANS} rows={COMPARE} />
        </DetailsModal>
        <DetailsModal label="How we compare to freelancers and agencies" title={`${VERSUS.title} ${VERSUS.accent}`}>
          <VersusTable {...VERSUS} />
        </DetailsModal>
      </Plans>
      {/* "What one credit gets you", hidden for now:
      <Credits {...CREDITS} /> */}
      <Reviews clutchHref={STUDIO.clutch} />
      <Faq {...FAQ} cta={{ href: "/book-a-meeting", label: "Book a session" }} />
      <ContactSection {...CONTACT} brief="Tell us about your product and who it's for" />
    </ScrollStage>
  );
}
