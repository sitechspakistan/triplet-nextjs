import Hero from "@/components/home/Hero";
import BouncingBall from "@/components/home/BouncingBall";
import Services from "@/components/home/Services";
import ChaosToOrder from "@/components/home/ChaosToOrder";
import CaseStudies from "@/components/home/CaseStudies";
import Reviews from "@/components/home/Reviews";
import LeadKit from "@/components/home/LeadKit";
import ClosingCta from "@/components/home/ClosingCta";
import ScrollStage from "@/components/home/ScrollStage";

export const metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  return (
    <ScrollStage>
      {/* Pinned, scroll-scrubbed scenes */}
      <Hero />
      <BouncingBall />
      <Services />
      <ChaosToOrder />
      <CaseStudies />

      {/* Calm content bands */}
      <Reviews />
      <LeadKit />
      <ClosingCta />
    </ScrollStage>
  );
}
