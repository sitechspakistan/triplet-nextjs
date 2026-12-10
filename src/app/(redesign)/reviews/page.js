// Case studies ("Nothing moves in a straight line…") hidden on inner pages for now.
// import CaseStudies from "@/components/home/CaseStudies";
import ScrollStage from "@/components/home/ScrollStage";
import ClutchReviews from "@/components/reviews/ClutchReviews";
import ReviewQuotes from "@/components/reviews/ReviewQuotes";
import ReviewsHero from "@/components/reviews/ReviewsHero";
import ContactSection from "@/components/service/ContactSection";
import reviewsPage from "@/data/reviews";

export const metadata = {
  title: { absolute: reviewsPage.seo.title },
  description: reviewsPage.seo.description,
  alternates: { canonical: "/reviews" },
  openGraph: { title: reviewsPage.seo.title, description: reviewsPage.seo.description, url: "/reviews" },
};

export default function ReviewsPage() {
  const { hero, quotes, clutch, contact } = reviewsPage;

  return (
    <ScrollStage>
      <ReviewsHero {...hero} />
      <ReviewQuotes {...quotes} />
      {/* <CaseStudies /> */}
      <ClutchReviews {...clutch} />
      <ContactSection {...contact} service="Not sure yet" />
    </ScrollStage>
  );
}
