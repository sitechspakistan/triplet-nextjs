import { TESTIMONIALS } from "./home";

const reviewsPage = {
  seo: {
    title: "Client Reviews | Creative Triplet",
    description:
      "Don't just take our word for it. Read verified Clutch reviews from clients about working with Creative Triplet and the impact our animated explainer videos had on their businesses.",
  },
  hero: {
    tags: ["5.0 on Clutch", "Verified reviews", "Top explainer studio"],
    title: "Stories of impact",
    accent: "being made.",
    lead: "We're proud of the work we do, but don't just take our word for it. Hear directly from our clients about working with Creative Triplet and what our videos did for their businesses.",
  },
  quotes: {
    title: "In their",
    accent: "own words.",
    // Each quote gets one of the brand colours, in order.
    items: TESTIMONIALS.map((t, i) => ({ ...t, tone: ["teal", "coral", "orange"][i % 3] })),
  },
  clutch: {
    title: "Every review,",
    accent: "verified by Clutch.",
    text: "Clutch interviews our clients directly, so every review below is independent and unedited.",
  },
  contact: {
    title: "Let's write your",
    accent: "success story.",
  },
};

export default reviewsPage;
