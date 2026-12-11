import ScrollStage from "@/components/home/ScrollStage";
import Reviews from "@/components/home/Reviews";
import Plans from "@/components/pricing/Plans";
import { ComparePlans, Credits, Versus } from "@/components/pricing/PricingDetails";
import PricingHero from "@/components/pricing/PricingHero";
import ContactSection from "@/components/service/ContactSection";
import Faq from "@/components/service/Faq";
import { STUDIO } from "@/data/services";
import {
  ANNUAL_MONTHS,
  COMPARE,
  CONTACT,
  CREDITS,
  ENTERPRISE,
  FAQ,
  HERO,
  PLANS,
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
      <Plans plans={PLANS} annualMonths={ANNUAL_MONTHS} enterprise={ENTERPRISE} terms={TERMS} single={SINGLE} />
      <ComparePlans plans={PLANS} rows={COMPARE} />
      <Credits {...CREDITS} />
      <Versus {...VERSUS} />
      <Reviews clutchHref={STUDIO.clutch} />
      <Faq {...FAQ} />
      <ContactSection
        {...CONTACT}
        brief="Tell us about your product and who it's for"
        service="Free concepts (pricing page)"
      />
    </ScrollStage>
  );
}
