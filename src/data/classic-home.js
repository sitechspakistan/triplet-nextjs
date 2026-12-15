// Content for the home page, rebuilt from the original creativetriplet.com
// home page. Vimeo videos are { id, hash }; posters were saved from Vimeo
// into /images/classic/posters/<id>.jpg so each card has an image at once.

export const CLASSIC_HERO = {
  before: "Videos That Helped Raise",
  highlight: "$850M+",
  after: "for VC-Backed Startups",
  lead: "From Seed to Series D, we help high-growth startups simplify their story, accelerate GTM, and drive adoption with videos built to convert, not just impress.",
  video: { src: "/images/classic/hero.mp4", poster: "/images/classic/hero-poster.jpg" },
};

export const CLASSIC_USE_CASES = {
  title: "Videos That Help You Raise,",
  titleLine2: "Sell, and Scale Fast",
  lead: "We craft high-conversion video assets used in million-dollar pitch decks, high-stakes product launches, and onboarding flows that drive real adoption, not vanity views",
  items: [
    {
      title: "Fundraising Explainers",
      text: "Pitch visuals that simplify deep tech, biotech and AI, and have helped our clients raise over **$850M+** across Seed to Series D. Investors don’t fund what they don’t understand. We fix that.",
      video: { id: "1098287986", hash: "f9cff4a3c7" },
    },
    {
      title: "Product Demos",
      text: "Show how it works. Fast. These walkthroughs of up to 60 seconds close the gap between discovery and sign-up, no hand-holding required.",
      video: { id: "1098292166", hash: "e7a6dfbf56" },
    },
    {
      title: "Onboarding Journeys",
      text: "First impressions are everything. We help users land smoothly, activate faster, and stick around longer, without customer success lifting a finger.",
      video: { id: "1042932520", hash: "a314b88fd5" },
    },
    {
      title: "Platform Workflows",
      text: "Data-heavy? AI-powered? B2B enterprise? We visualize complex workflows clearly so your prospects “get it” in under 60 seconds.",
      video: { id: "1098286335", hash: "64b067f8f8" },
    },
    {
      title: "Vision-Led Explainers",
      text: "Not just what the product does, but why it matters. These videos sell the mission, not just the mechanics. Perfect for investors, strategic hires, and high-stakes conversations.",
      video: { id: "1098293846", hash: "0e5adf0b9c" },
    },
    {
      title: "Deep Tech Visualizations",
      text: "When the science is advanced, the story needs simplicity. We translate complex biotech and infrastructure into visual clarity that investors and stakeholders can act on.",
      video: { id: "1098294723", hash: "dc0162c167" },
    },
  ],
};

export const CLASSIC_PROJECTS = {
  eyebrow: "Selected Projects",
  title: "The Best of the Best",
  items: [
    {
      title: "Microsoft",
      tags: ["B2C", "Featured", "VC"],
      id: "602215167",
      hash: "01d057ba98",
      image: "/images/option-2/projects/microsoft.png",
    },
    {
      title: "Physics For Food",
      tags: ["B2B", "Featured", "VC"],
      id: "746877725",
      image: "/images/option-2/projects/physics-for-food.jpg",
    },
    {
      title: "Huawei",
      tags: ["B2C", "Featured", "Information Technology", "VC"],
      id: "338241178",
      hash: "b1b6d05b90",
      image: "/images/option-2/projects/huawei.jpg",
    },
    {
      title: "Mono Vs Multi-Repo",
      tags: ["Featured", "Information Technology", "VC"],
      id: "746867677",
      hash: "d8891e1871",
      image: "/images/option-2/projects/mono-vs-multi-repo.jpg",
    },
    {
      title: "Zeil: Hero Video",
      tags: ["Information Technology", "VC"],
      id: "1055320580",
      hash: "40a35618ce",
      image: "/images/option-2/projects/zeil.png",
    },
    {
      title: "Boomerang FX I Explainer Video by Creative Triplet",
      tags: ["Information Technology", "VC"],
      id: "1042932806",
      hash: "3e82a9d1a3",
      image: "/images/option-2/projects/boomerang-fx.jpg",
    },
  ],
};

export const CLASSIC_CLIENTS = {
  title: "Trusted by Fortune 500 & VC-Backed Startups",
  text: "Creative Triplet takes pride in having helped some well-known brands & startups overcome their complex marketing challenges by taking an innovative approach to stand unique and achieve incredible results.",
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
};

export const CLASSIC_STEPS = [
  {
    title: "Diagnose the Gap",
    text: "We don’t waste time with bloated discovery calls. In a focused session, we zero in on what’s holding your narrative back, whether it's investor clarity, user comprehension, or onboarding friction. We align fast on your audience, growth goals, and product positioning.",
  },
  {
    title: "Craft the Narrative",
    text: "This isn’t just a script. It’s a fundraising asset or GTM weapon. We map your story to what investors, buyers, or users actually need to hear to move. Every storyboard is built with conversion in mind: funding, activation, or close.",
  },
  {
    title: "Bring It to Life",
    text: "Custom design. High-velocity motion. Fast turnaround. No freelancers. No fluff. Every frame is purpose-built by a core team that understands what’s at stake, whether you’re weeks from demo day or onboarding your first enterprise client.",
  },
];

// `**text**` marks bold words in results.
export const CLASSIC_CASES = [
  {
    title: "BillionToOne: $130M+ Series D (YC S17 graduate)",
    text: "We transformed their ultra-complex molecular-counting tech into a compelling investment narrative: a video asset featured directly in their Series D deck.",
    results: [
      "Closed a **$130M oversubscribed round**, achieving **unicorn status** (~$1B valuation)",
      "Scaled from **$0 to $125M ARR in four years**, completed global rollout to 500K+ patients",
    ],
    cta: "Let’s Talk",
    video: { id: "1098294723", hash: "dc0162c167" },
  },
  {
    title: "Schoox: $8.5M raised; Vista-backed to Scale Enterprise Learning",
    text: "Produced an explainer showing how Schoox powers AI-driven skills mapping, microlearning, and analytics for global frontline teams.",
    results: [
      "3,500+ clients across 135 countries",
      "25% YoY customer growth across frontline industries",
      "About $8.5M raised, plus investment from Vista Equity Partners",
    ],
    cta: "Read the case study",
    href: "/work/schoox-saas-explainer-videos",
    video: { id: "1098292166", hash: "e7a6dfbf56" },
  },
  {
    title: "Neura Health: $8M seed (+$2.2M pre-seed), $23.8M total to date",
    text: "Developed a suite of care-pipeline videos, from migraine treatment to dementia workflows, tailored for employers, health plans, and end users.",
    results: [
      "Aided expansion into enterprise channels post-$8M seed round",
      "Delivered measurable patient impact: **2.6x ROI** in ER savings and **3.5x overall return** for employers",
      "Published NPS of 90 and peer-reviewed clinical outcomes",
    ],
    cta: "Book A Meeting",
    href: "/book-a-meeting",
    video: { id: "1098292977", hash: "af5a72a31b" },
  },
  {
    title: "Novi Labs: $11M+ raised; $35M PE to scale AI for energy",
    text: "Produced a 3-part video suite visualizing Novi’s Insight Engine, Forecasting ML, and analytics, replacing legacy oil & gas research tools.",
    results: [
      "Closed enterprise deals with Shell, Fidelity, and more",
      "Scaled from $918K bootstrapped to $11M+ in funding",
      "Secured $35M PE round led by Invictus Growth",
    ],
    cta: "Let’s Do It!",
    video: { id: "1098286335", hash: "64b067f8f8" },
  },
  {
    title: "Fundmetric: $300K+ Raised; AI-first Fundraising for Higher Ed & Nonprofits",
    text: "Produced a platform video visualizing how Fundmetric unifies donor data to predict behavior, automate campaigns, and drive giving.",
    results: [
      "Clients saw +20% more donations and 2× response rates",
      "Backed by **Volta** and **BDC Capital** with $300K+ raised",
      "Positioned to disrupt the $500B+ nonprofit fundraising market",
    ],
    cta: "Let’s Do It!",
    video: { id: "1098295340", hash: "32c1973467" },
  },
];
