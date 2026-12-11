import Reviews from "@/components/home/Reviews";
import ScrollStage from "@/components/home/ScrollStage";
import ContactSection from "@/components/service/ContactSection";
import Faq from "@/components/service/Faq";
import ProcessPath from "@/components/service/ProcessPath";
import ServiceCases from "@/components/service/ServiceCases";
import ServiceGrid from "@/components/service/ServiceGrid";
import ServiceHero from "@/components/service/ServiceHero";
import WhyUs from "@/components/service/WhyUs";
import { PROCESS, RESULTS, SERVICE_LINKS, STUDIO, WHY } from "@/data/services";
import overview from "@/data/services/overview";

export const metadata = {
  title: { absolute: overview.seo.title },
  description: overview.seo.description,
  alternates: { canonical: "/services" },
  openGraph: { title: overview.seo.title, description: overview.seo.description, url: "/services" },
};

export default function ServicesPage() {
  const { hero, grid, cases, faq, contact } = overview;

  return (
    <ScrollStage>
      <ServiceHero
        {...hero}
        crumbs={[{ label: "Home", href: "/" }, { label: "Services" }]}
        primary={{ href: "#contact", label: "Get a quote" }}
        secondary={{ href: "/book-a-meeting", label: "Free creative session" }}
        showTrust={false}
      />
      <ServiceGrid {...grid} links={SERVICE_LINKS} />
      <WhyUs {...WHY} />
      <ProcessPath {...PROCESS} />
      <ServiceCases {...cases} results={cases.results.map((key) => RESULTS[key])} />
      <Reviews clutchHref={STUDIO.clutch} />
      <Faq {...faq} />
      <ContactSection {...contact} service="Not sure yet" />
    </ScrollStage>
  );
}
