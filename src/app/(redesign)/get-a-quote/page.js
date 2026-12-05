import Reviews from "@/components/home/Reviews";
import ScrollStage from "@/components/home/ScrollStage";
import QuoteHero from "@/components/quote/QuoteHero";
import { STUDIO } from "@/data/services";
import quotePage from "@/data/quote";

export const metadata = {
  title: { absolute: quotePage.seo.title },
  description: quotePage.seo.description,
  alternates: { canonical: "/get-a-quote" },
  openGraph: { title: quotePage.seo.title, description: quotePage.seo.description, url: "/get-a-quote" },
};

export default function GetAQuotePage() {
  const { hero, types, budgets } = quotePage;

  return (
    <ScrollStage>
      <QuoteHero {...hero} types={types} budgets={budgets} />
      <Reviews clutchHref={STUDIO.clutch} />
    </ScrollStage>
  );
}
