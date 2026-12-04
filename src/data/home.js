// Home page content. Copy lives here so section components stay presentational.

export const CONTACT = {
  phone: "+1 (817) 753 4447",
  phoneHref: "tel:+18177534447",
  email: "info@creativetriplet.com",
};

export const SHOWREEL = {
  src: "/images/home/showreel.mp4",
  poster: "/images/home/ldj-frame.webp",
  label: "Showreel 2026",
};

// width/height are the source image's natural size; the marquee scales them to a fixed height.
export const BACKERS = [
  { name: "a16z", src: "/images/home/backers/a16z.png", width: 700, height: 286 },
  { name: "Sequoia", src: "/images/home/backers/sequoia.png", width: 900, height: 118 },
  { name: "Y Combinator", src: "/images/home/backers/y-combinator.png", width: 900, height: 186 },
  { name: "SoftBank", src: "/images/home/backers/softbank.png", width: 500, height: 73 },
  { name: "Tiger Global", src: "/images/home/backers/tiger-global.png", width: 828, height: 85 },
  { name: "General Catalyst", src: "/images/home/backers/general-catalyst.png", width: 363, height: 127 },
];

export const PROCESS_STEPS = [
  {
    tone: "teal",
    stroke: "The teal stroke",
    title: "Diagnose the gap",
    text: "A focused session to find what's holding your narrative back: investor clarity, user comprehension or onboarding friction.",
  },
  {
    tone: "coral",
    stroke: "The coral stroke",
    title: "Craft the narrative",
    text: "We map your story to what investors, buyers or users need to hear, with conversion as the goal.",
  },
  {
    tone: "orange",
    stroke: "The orange stroke",
    title: "Bring it to life",
    text: "Custom design and fast, crafted motion by our core studio team.",
  },
];

// `color` tints the thumbnail frame (visible behind transparent artwork).
export const SERVICES = [
  {
    tag: "Raise",
    title: "Fundraising explainers",
    text: "Deep tech, biotech and AI, simplified for investors.",
    color: "var(--teal)",
    image: "/images/home/services/fundraising.webp",
    fit: "contain",
  },
  {
    tag: "Sell",
    title: "Product demos",
    text: "Short walkthroughs that move viewers from discovery to sign-up.",
    color: "var(--coral)",
    image: "/images/home/services/product-demo.webp",
  },
  {
    tag: "Scale",
    title: "Onboarding journeys",
    text: "Help users activate faster and stay longer.",
    color: "var(--orange)",
    image: "/images/home/services/onboarding.webp",
  },
  {
    tag: "Sell",
    title: "Platform workflows",
    text: "Complex, data-heavy B2B workflows, visualised clearly.",
    color: "var(--navy)",
    image: "/images/home/services/platform-workflows.webp",
  },
  {
    tag: "Raise",
    title: "Vision-led explainers",
    text: "The mission behind your product, and why it matters.",
    color: "linear-gradient(90deg, var(--teal), var(--orange))",
    image: "/images/home/services/vision.webp",
  },
  {
    tag: "Explain",
    title: "Deep tech visualisations",
    text: "Complex biotech and infrastructure, translated into clear visuals.",
    color: "#3a3a3a",
    image: "/images/home/services/deep-tech.webp",
  },
  {
    tag: "Any industry",
    title: "Explainer and training videos",
    text: "Character-led 2D stories, from construction contracts to course content.",
    color: "var(--paper)",
    image: "/images/home/services/explainer-training.webp",
  },
];

export const ORDER_CAPTIONS = [
  {
    lead: "Right now, your product looks like",
    accent: "this.",
    tone: "coral",
    text: "To investors, buyers and new users, it's a cloud of features and jargon.",
  },
  { lead: "We put it", accent: "in order.", tone: "teal", text: "One audience, one problem, one story." },
  {
    lead: "Then we give it",
    accent: "character.",
    tone: "orange",
    text: "Custom illustration and motion in your brand, designed in-house.",
  },
  { lead: "So people", accent: "press play.", tone: "coral", text: "And invest, buy or sign up when it ends." },
];

export const FEATURED_CASE = {
  href: "https://creativetriplet.com/work/ldj-construction-explainer-video/",
  image: "/images/home/ldj-frame.webp",
  alt: "LDJ explainer frame: illustrated house frame with planning stages",
  tags: ["Construction", "2D animated explainer", "New case study"],
  title: "LDJ: explaining construction contracts and project planning",
  accent: "through animation",
};

export const CASES = [
  {
    sector: "Biotech, Series D",
    client: "BillionToOne",
    stat: "$130M",
    text: "An oversubscribed round, with our video featured in the Series D deck.",
    bg: "var(--teal)",
    image: "/images/home/cases/billiontoone.webp",
  },
  {
    sector: "Healthtech",
    client: "Neura Health",
    stat: "2.6x ROI",
    text: "In ER savings, explained to employers, health plans and patients.",
    bg: "var(--orange)",
    image: "/images/home/cases/neura-health.webp",
  },
  {
    sector: "Learning SaaS",
    client: "Schoox",
    stat: "3,500+",
    text: "Clients worldwide learning with AI skills mapping and microlearning.",
    bg: "var(--coral)",
    image: "/images/home/cases/schoox.webp",
  },
  {
    sector: "Energy AI",
    client: "Novi Labs",
    stat: "$35M",
    text: "Raised after enterprise deals with Shell and Fidelity.",
    bg: "var(--paper)",
    image: "/images/home/cases/novi-labs.webp",
  },
  {
    sector: "Nonprofit SaaS",
    client: "Fundmetric",
    stat: "+20%",
    text: "More donations for the nonprofits using its platform.",
    bg: "#5B7BFB",
    image: "/images/home/cases/fundmetric.webp",
  },
];

export const CLUTCH_BADGES = [
  { alt: "Clutch Top Explainer Video Company 2023", src: "/images/home/clutch/top-2023.png", width: 360, height: 486 },
  { alt: "Clutch Top Explainer Video Company 2024", src: "/images/home/clutch/top-2024.png", width: 360, height: 486 },
  { alt: "Clutch Global Fall 2023", src: "/images/home/clutch/global-fall-2023.png", width: 360, height: 309 },
  { alt: "Clutch Global Fall 2024", src: "/images/home/clutch/global-fall-2024.png", width: 360, height: 308 },
];

export const TESTIMONIALS = [
  {
    quote:
      "Creative Triplet turns our visions into reality and creates content that perfectly aligns with our style and needs.",
    author: "Creative Director, Gravity Video",
  },
  {
    quote: "It is their excellent project management that makes working with Creative Triplet a dream.",
    author: "Director, Graphic Design & Advertising Company",
  },
  { quote: "The videos took our courses to the next level.", author: "Lead Designer, Digital Marketing Agency" },
];

export const KIT_POINTS = [
  "The beat-by-beat structure for a short product demo",
  "A fill-in script template for investor explainers",
  "A teardown of a deep-tech story built for a pitch deck",
  "A pre-kickoff checklist so your video ships faster",
];

export const KIT_TOPICS = [
  "Fundraising explainer",
  "Product demo",
  "Onboarding videos",
  "Explainer or training video",
  "Not sure yet",
];
