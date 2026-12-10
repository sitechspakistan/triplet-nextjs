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

// Email landing page: deliberately not linked from the site navigation.
export const metadata = {
  title: { absolute: SEO.title },
  description: SEO.description,
  alternates: { canonical: "/explainer-video-cost" },
  openGraph: { title: SEO.title, description: SEO.description, url: "/explainer-video-cost" },
};

// FAQ rich results for the pricing questions.
const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.items.map(({ q, a }) => ({
    "@type": "Question",
    name: q,
    acceptedAnswer: { "@type": "Answer", text: a },
  })),
};

export default function ExplainerVideoCostPage() {
  return (
    <ScrollStage>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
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
