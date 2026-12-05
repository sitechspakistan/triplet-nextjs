import WORK_VIDEOS from "./work-videos";

const filters = ["B2B", "B2C", "Information Technology", "Health Care", "Education"];

const workPage = {
  seo: {
    title: "Our Work | Animated Explainer Video Portfolio | Creative Triplet",
    description:
      "From global brands to local heroes, we've helped countless businesses reach their goals through video. Explore our animated explainer video portfolio and see the results for yourself.",
  },
  hero: {
    tags: ["Explainer videos", "Product demos", "Training"],
    title: "A showcase of",
    accent: "our finest work.",
    lead: "From global brands to local heroes, we've helped countless businesses reach their goals through the power of video. Press play and see the results for yourself.",
    stats: [
      { value: `${WORK_VIDEOS.length}+`, label: "videos in this showcase" },
      { value: `${filters.length}`, label: "industries and audiences" },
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
