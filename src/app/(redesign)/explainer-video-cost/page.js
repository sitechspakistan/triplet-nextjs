import ScrollStage from "@/components/home/ScrollStage";
import ClientLogos from "@/components/pricing/ClientLogos";
import Plans from "@/components/pricing/Plans";
import Portfolio from "@/components/pricing/Portfolio";
import PricingHero from "@/components/pricing/PricingHero";
import ContactSection from "@/components/service/ContactSection";
import Faq from "@/components/service/Faq";
import {
  ANNUAL_MONTHS,
  CLIENTS,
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
import { NO_INDEX, pageMetadata } from "@/lib/seo";

const PATH = "/explainer-video-cost";

// Email landing page: left out of the site navigation, sitemap.xml and search results.
export const metadata = { ...pageMetadata({ ...SEO, path: PATH }), robots: NO_INDEX };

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
      <Plans
        plans={PLANS}
        annualMonths={ANNUAL_MONTHS}
        single={SINGLE}
        details={{ compare: COMPARE, versus: VERSUS, enterprise: ENTERPRISE, terms: TERMS }}
      />
      <ClientLogos {...CLIENTS} />
      {/* "What one credit gets you", hidden for now:
      <Credits {...CREDITS} /> */}
      <Faq {...FAQ} cta={{ href: "/book-a-meeting", label: "Book a session" }} />
      <ContactSection {...CONTACT} clutch brief="Tell us about your product and who it's for" />
    </ScrollStage>
  );
}
