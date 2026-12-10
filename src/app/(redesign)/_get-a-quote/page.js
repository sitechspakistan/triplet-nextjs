// PARKED: the /get-a-quote page is switched off for now. The leading "_" makes
// this a private folder, so Next.js does not route it; /get-a-quote redirects
// to the home page form (see next.config.mjs) and every "Get a quote" button
// scrolls to the #contact form on its own page. Rename the folder back to
// "get-a-quote" and remove the redirect to bring the page back.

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
