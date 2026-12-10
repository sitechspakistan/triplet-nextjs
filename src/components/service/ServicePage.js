import Reviews from "@/components/home/Reviews";
import ScrollStage from "@/components/home/ScrollStage";
import { STUDIO } from "@/data/services";
import ContactSection from "./ContactSection";
import Faq from "./Faq";
import Placements from "./Placements";
import ProcessPath from "./ProcessPath";
import RelatedServices from "./RelatedServices";
import ServiceCases from "./ServiceCases";
import ServiceHero from "./ServiceHero";
import ServiceTypes from "./ServiceTypes";
import WhatIs from "./WhatIs";
import WhyUs from "./WhyUs";
import { JsonLd, serviceSchema } from "./serviceSchema";

/** One service page, built entirely from a SERVICE_PAGES entry. */
export default function ServicePage({ page }) {
  return (
    <>
      <JsonLd data={serviceSchema(page)} />
      <ScrollStage>
        <ServiceHero
          {...page.hero}
          crumbs={[{ label: "Home", href: "/" }, { label: "Services", href: "/services" }, { label: page.name }]}
          primary={{ href: "#contact", label: "Get a quote" }}
          secondary={{ href: "/book-a-meeting", label: "Free creative session" }}
        />
        <WhatIs {...page.what} />
        <ServiceTypes {...page.types} />
        <WhyUs {...page.why} />
        <ProcessPath {...page.process} />
        <ServiceCases {...page.cases} />
        <Placements {...page.live} />
        <Reviews clutchHref={STUDIO.clutch} />
        <Faq {...page.faq} />
        <ContactSection {...page.contact} service={page.name} />
        <RelatedServices links={page.related} />
      </ScrollStage>
    </>
  );
}

/** Next.js metadata for a service page. */
export function serviceMetadata(page) {
  const { title, description } = page.seo;
  return {
    title: { absolute: title },
    description,
    alternates: { canonical: page.path },
    openGraph: { title, description, url: page.path, type: "website", images: ["/images/home/ldj-frame.webp"] },
    twitter: { card: "summary_large_image", title, description },
  };
}
