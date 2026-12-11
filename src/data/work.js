import WORK_VIDEOS from "./work-videos";

const filters = ["B2B", "B2C", "Information Technology", "Health Care", "Education"];

const workPage = {
  seo: {
    title: "Explainer Video Examples & Portfolio | Creative Triplet",
    description:
      "Watch animated explainer, product demo and training videos we've made for SaaS, healthcare and education brands, from startups to Microsoft and Huawei.",
  },
  hero: {
    tags: ["Explainer videos", "Product demos", "Training"],
    title: "A showcase of",
    accent: "our finest work.",
    lead: "From global brands to local heroes, we've helped countless businesses reach their goals through the power of video. Press play and see the results for yourself.",
    video: { id: "1254700772", hash: "a978058bca", title: "Creative Triplet showreel" },
    stats: [
      { value: `1500+`, label: "videos in this showcase" },
      { value: `12+`, label: "industries and audiences" },
      { value: "5.0", label: "average rating on Clutch" },
    ],
  },
  gallery: {
    title: "Press play on",
    accent: "our portfolio.",
    filters,
    videos: WORK_VIDEOS,
  },
  contact: {
    title: "Your video could be",
    accent: "next.",
  },
};

export default workPage;
