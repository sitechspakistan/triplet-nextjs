import Reviews from "@/components/home/Reviews";
import ScrollStage from "@/components/home/ScrollStage";
import QuoteHero from "@/components/quote/QuoteHero";
import { STUDIO } from "@/data/services";
import quotePage from "@/data/quote";
import { JsonLd, pageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...quotePage.seo, path: "/get-a-quote" });

export default function GetAQuotePage() {
  const { hero, kinds, types, budgets } = quotePage;

  return (
    <ScrollStage>
      <JsonLd
        data={pageSchema({
          ...quotePage.seo,
          path: "/get-a-quote",
          type: "ContactPage",
          crumbs: [{ name: "Get a quote", path: "/get-a-quote" }],
        })}
      />
      <QuoteHero {...hero} kinds={kinds} types={types} budgets={budgets} />
      <Reviews clutchHref={STUDIO.clutch} />
    </ScrollStage>
  );
}
