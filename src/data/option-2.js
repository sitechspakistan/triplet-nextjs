// Content for the /option-2 home page. Copy for the new sections comes from the
// original creativetriplet.com home page.

// Results that float over the home hero's showreel.
export const HERO_CHIPS = [
  { value: "$130M", label: "BillionToOne · Series D", tone: "teal" },
  { value: "3,500+", label: "Schoox · clients worldwide", tone: "orange" },
  { value: "2.6x ROI", label: "Neura Health · ER savings", tone: "coral" },
];

// White source logos, tinted with each firm's brand colour by CSS (lightened
// where the real colour would vanish on the dark hero).
export const COLOR_BACKERS = [
  { name: "a16z", src: "/images/home/backers/a16z.png", width: 700, height: 286, color: "#ef6a2f" },
  { name: "Sequoia", src: "/images/home/backers/sequoia.png", width: 900, height: 118, color: "#1fa35a" },
  { name: "Y Combinator", src: "/images/home/backers/y-combinator.png", width: 900, height: 186, color: "#f26625" },
  { name: "SoftBank", src: "/images/home/backers/softbank.png", width: 500, height: 73, color: "#c4c4c4" },
  { name: "Tiger Global", src: "/images/home/backers/tiger-global.png", width: 828, height: 85, color: "#e3761b" },
  {
    name: "General Catalyst",
    src: "/images/home/backers/general-catalyst.png",
    width: 363,
    height: 127,
    color: "#ffffff",
  },
];

export const USE_CASES = {
  eyebrow: "What we make",
  title: "Video for every stage,",
  accent: "from raise to scale.",
  lead: "The pitch that closes your round, the demo that wins the deal, the onboarding that keeps users around. Six kinds of video, each built around one goal you can measure.",
  link: { href: "/services", label: "Explore our services" },
  items: [
    {
      tag: "Raise",
      tone: "teal",
      title: "Fundraising explainers",
      text: "Pitch visuals that simplify deep tech, biotech and AI, and helped our clients raise $850M+ from seed to Series D. Investors don't fund what they don't understand. We fix that.",
      image: "/images/home/services/fundraising.webp",
      href: "/services/explainer-videos",
      cta: "Explore fundraising videos",
    },
    {
      tag: "Sell",
      tone: "coral",
      title: "Product demos",
      text: "Show how it works, fast. 60–90 second walkthroughs that close the gap between discovery and sign-up.",
      image: "/images/home/services/product-demo.webp",
      href: "/services/product-videos",
    },
    {
      tag: "Scale",
      tone: "orange",
      title: "Onboarding journeys",
      text: "First impressions are everything. Help users land smoothly, activate faster and stick around longer.",
      image: "/images/home/services/onboarding.webp",
      href: "/services/training-videos",
    },
    {
      tag: "Sell",
      tone: "violet",
      title: "Platform workflows",
      text: "Data-heavy, AI-powered B2B workflows, visualised so prospects get it in under 90 seconds.",
      image: "/images/home/services/platform-workflows.webp",
      href: "/services/app-demo-videos",
    },
    {
      tag: "Raise",
      tone: "teal",
      title: "Vision-led explainers",
      text: "Not just what the product does, but why it matters. Videos that sell the mission, not just the mechanics.",
      image: "/images/home/services/vision.webp",
      href: "/services/explainer-videos",
    },
    {
      tag: "Explain",
      tone: "coral",
      title: "Deep tech visualisations",
      text: "When the science is advanced, the story needs simplicity. We turn complex biotech and infrastructure into visuals investors and stakeholders can act on.",
      image: "/images/home/services/deep-tech.webp",
      href: "/services/explainer-videos",
      wide: true,
    },
  ],
};

// Vimeo ids (and `hash` for unlisted videos) from the original site's "Selected projects".
export const PROJECTS = {
  eyebrow: "Selected work",
  title: "Stories we're",
  accent: "proudest of.",
  lead: "A few favourites from 135+ videos for Microsoft, Huawei and fast-growing startups. Hover a project to preview it, click to watch with sound.",
  items: [
    {
      title: "Microsoft",
      tags: ["B2C", "Employee devices"],
      id: "602215167",
      hash: "01d057ba98",
      image: "/images/option-2/projects/microsoft.png",
    },
    {
      title: "Physics For Food",
      tags: ["B2B", "VC-backed"],
      id: "746877725",
      image: "/images/option-2/projects/physics-for-food.jpg",
    },
    {
      title: "Huawei",
      tags: ["B2C", "IT"],
      id: "338241178",
      hash: "b1b6d05b90",
      image: "/images/option-2/projects/huawei.jpg",
    },
    {
      title: "Mono vs multi-repo",
      tags: ["IT", "VC-backed"],
      id: "746867677",
      hash: "d8891e1871",
      image: "/images/option-2/projects/mono-vs-multi-repo.jpg",
    },
    {
      title: "Zeil – Hero video",
      tags: ["IT", "VC-backed"],
      id: "1055320580",
      hash: "40a35618ce",
      image: "/images/option-2/projects/zeil.png",
    },
    {
      title: "Boomerang FX",
      tags: ["IT", "VC-backed"],
      id: "1042932806",
      hash: "3e82a9d1a3",
      image: "/images/option-2/projects/boomerang-fx.jpg",
    },
  ],
};

export const CLIENTS = {
  eyebrow: "Our clients",
  title: "Trusted by Fortune 500",
  accent: "and VC-backed startups.",
  lead: "Global brands and the startups set to join them come to us with complex stories. They leave with videos that win funding, close deals and get products used.",
  sectors: ["Healthcare & biotech", "Enterprise SaaS", "Fintech", "Logistics", "Consumer tech", "Deep tech"],
  // Files are /images/option-2/clients/01.png … 20.png, in this order.
  logos: [
    "Pfizer",
    "Takeda",
    "Baxter",
    "GoDaddy",
    "Philips",
    "Janssen",
    "DHL",
    "Fundmetric",
    "Neura Health",
    "Schoox",
    "Scania",
    "P&G",
    "Microsoft",
    "Xbox",
    "Johnson & Johnson",
    "Huawei",
    "Novi Labs",
    "EY",
    "BillionToOne",
    "Yscript",
  ],
  numbers: [
    { value: "$850M+", label: "raised by the startups we've worked with", tone: "teal" },
    { value: "135+", label: "videos in our portfolio", tone: "coral" },
    { value: "5.0", label: "average rating across 15 Clutch reviews", tone: "orange" },
    { value: "100%", label: "made in-house, no freelancers", tone: "navy" },
  ],
};

export const HOW_WE_WORK = {
  title: "Three steps from",
  accent: "brief to final frame.",
  lead: "No bloated discovery, no freelancers, no fluff. One core team takes your story from first call to final frame.",
  steps: [
    {
      tone: "teal",
      icon: "target",
      kicker: "Diagnose",
      title: "Diagnose the gap",
      text: "We don't waste time with bloated discovery calls. In a focused session we zero in on what's holding your narrative back, whether that's investor clarity, user comprehension or onboarding friction.",
      points: ["Audience and growth goals", "Product positioning", "What success looks like"],
    },
    {
      tone: "coral",
      icon: "lines",
      kicker: "Craft",
      title: "Craft the narrative",
      text: "This isn't just a script: it's a fundraising asset or go-to-market tool. We map your story to what investors, buyers or users need to hear to move, and build every storyboard with conversion in mind.",
      points: ["Script and messaging", "Storyboard and style frames", "Your sign-off at every stage"],
    },
    {
      tone: "orange",
      icon: "play",
      kicker: "Animate",
      title: "Bring it to life",
      text: "Custom design, high-velocity motion and fast turnaround. Every frame is built by a core team that understands what's at stake, whether you're weeks from demo day or onboarding your first enterprise client.",
      points: ["Custom illustration and motion", "Voiceover, music and sound", "Delivered in every format you need"],
    },
  ],
};
