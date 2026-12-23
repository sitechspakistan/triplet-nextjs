import Films from "@/components/brand-partner/Films";
import QuoteProvider from "@/components/brand-partner/QuoteContext";
import QuoteTray from "@/components/brand-partner/QuoteTray";
import LogoDrawing from "@/components/brand-partner/LogoDrawing";
import { Contact, Results, Reviews, Team, Ways } from "@/components/brand-partner/Sections";
import Services from "@/components/brand-partner/Services";
import Suppliers from "@/components/brand-partner/Suppliers";
import Timeline from "@/components/brand-partner/Timeline";
import s from "@/components/brand-partner/BrandPartner.module.css";
import ScrollStage from "@/components/home/ScrollStage";
import LandingHero from "@/components/landing/LandingHero";
import ClientLogos from "@/components/pricing/ClientLogos";
import Faq from "@/components/service/Faq";
import page from "@/data/landing/brand-partner";
import { CLIENTS } from "@/data/pricing";
import { SITE_URL } from "@/data/services/shared";
import { JsonLd, pageSchema } from "@/lib/schema";
import { NO_INDEX, pageMetadata } from "@/lib/seo";

// Landing page: left out of the site navigation, sitemap.xml and search results.
export const metadata = { ...pageMetadata({ ...page.seo, path: page.path }), robots: NO_INDEX };

const schema = pageSchema({
  ...page.seo,
  path: page.path,
  crumbs: [{ name: page.name, path: page.path }],
  faq: page.faq.items,
  extra: [
    {
      "@type": "Service",
      "@id": `${SITE_URL}${page.path}#service`,
      name: page.name,
      serviceType: "Brand development, web design, video production and marketing",
      url: `${SITE_URL}${page.path}`,
      provider: { "@id": `${SITE_URL}/#organization` },
      areaServed: "Worldwide",
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Brand partner services",
        itemListElement: page.offers.map((name) => ({
          "@type": "Offer",
          itemOffered: { "@type": "Service", name },
        })),
      },
    },
  ],
});

export default function BrandPartnerPage() {
  return (
    <ScrollStage>
      <JsonLd data={schema} />
      <QuoteProvider>
        <LandingHero {...page.hero}>
          <LogoDrawing place="hero" className={s.heroLogo} />
        </LandingHero>
        <ClientLogos logos={CLIENTS.logos} {...page.clients} />
        <Services {...page.services} />
        <Suppliers {...page.suppliers} />
        <Films {...page.films}>
          <Results items={page.results} />
        </Films>
        <Timeline {...page.timeline} />
        <Ways {...page.ways} />
        <Team {...page.team} />
        <Reviews {...page.reviews} />
        <Faq {...page.faq} cta={{ href: "/book-a-meeting", label: "Book a session" }} />
        <Contact {...page.contact} />
        <QuoteTray />
      </QuoteProvider>
    </ScrollStage>
  );
}
