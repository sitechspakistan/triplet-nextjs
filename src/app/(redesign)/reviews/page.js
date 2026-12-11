// Case studies ("Nothing moves in a straight line…") hidden on inner pages for now.
// import CaseStudies from "@/components/home/CaseStudies";
import ScrollStage from "@/components/home/ScrollStage";
import ClutchReviews from "@/components/reviews/ClutchReviews";
import ReviewQuotes from "@/components/reviews/ReviewQuotes";
import ReviewsHero from "@/components/reviews/ReviewsHero";
import ContactSection from "@/components/service/ContactSection";
import reviewsPage from "@/data/reviews";
import { JsonLd, pageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({ ...reviewsPage.seo, path: "/reviews" });

export default function ReviewsPage() {
  const { hero, quotes, clutch, contact } = reviewsPage;

  return (
    <ScrollStage>
      <JsonLd
        data={pageSchema({ ...reviewsPage.seo, path: "/reviews", crumbs: [{ name: "Reviews", path: "/reviews" }] })}
      />
      <ReviewsHero {...hero} />
      <ReviewQuotes {...quotes} />
      {/* <CaseStudies /> */}
      <ClutchReviews {...clutch} />
      <ContactSection {...contact} service="Not sure yet" />
    </ScrollStage>
  );
}
