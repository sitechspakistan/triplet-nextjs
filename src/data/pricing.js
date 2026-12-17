// Explainer video pricing landing page (/explainer-video-cost). Sent in
// emails only, so nothing in the site navigation links here.

export const SEO = {
  title: "Explainer Video Cost: From $497 | Creative Triplet",
  description:
    "How much does an explainer video cost? One video is $497, or get 4 to 25 a month on plans from $1,499. Script, storyboard, voiceover and revisions included.",
};

export const HERO = {
  tag: "On-demand video production",
  title: "Tell us your idea.",
  accent: "Watch it in 48 hours.",
  lead: "Order a single video for $497, or keep fresh video coming every month on a plan from $1,499. Every video is directed and signed off by our in-house creative team.",
  // Looping reel on the right of the hero (Vimeo id + privacy hash).
  videos: [
    { id: "1254300617", hash: "d605e59624", title: "SongwritersDB" },
    { id: "1254300618", hash: "3a05f361d1", title: "MediWeb" },
    { id: "1254300619", hash: "a4dd239f61", title: "Opius AI" },
  ],
  answer: {
    question: "How much does an explainer video cost?",
    text: "With Creative Triplet, a single AI-assisted explainer video up to 60 seconds costs $497 and arrives in 48 hours. For a steady flow of video, our monthly plans bring that down to $300–$375 per video, with script, storyboard, voiceover and revisions always included.",
    figures: [
      { value: "$497", label: "one video, up to 60 seconds", tone: "teal" },
      { value: "$1,499", label: "a month, plans from 4 videos", tone: "coral" },
      { value: "$300–$375", label: "per video on a plan", tone: "orange" },
    ],
  },
};

// Annual billing = 10 months for 12 ("2 months free").
export const ANNUAL_MONTHS = 10;

export const PLANS = [
  {
    id: "launch",
    name: "Create",
    tone: "teal",
    who: "For seed-stage startups and small teams putting out regular video for the first time.",
    price: 1499,
    summary: "4 videos a month · 5 business days",
    features: [
      "4 video credits every month",
      "Delivered in 5 business days",
      "1 language, AI or human-style voiceover",
      "Your brand kit set up once and reused on every video",
      "Every video reviewed by a creative director",
      "Send requests by email",
    ],
  },
  {
    id: "growth",
    name: "Amplify",
    tone: "coral",
    popular: true,
    who: "For SaaS and B2B teams shipping features, campaigns and onboarding every month.",
    price: 3499,
    summary: "10 videos a month · 48 hours",
    features: [
      "10 video credits every month",
      "Delivered in 48 hours",
      "3 languages included",
      "Every video cut to 16:9, 9:16 and 1:1",
      "AI avatar of your founder or spokesperson",
      "Release notes turned into product update videos",
      "Custom 2D hero explainers available",
      "Your own creative director and a shared Slack channel",
    ],
  },
  {
    id: "scale",
    name: "Expand",
    tone: "orange",
    who: "For scale-ups and marketing teams running always-on ads and launches in several markets.",
    price: 7499,
    summary: "25 videos a month · 24 hours",
    features: [
      "25 video credits every month",
      "Everything included in Amplify",
      "Priority production with 24-hour Essential video delivery",
      "Up to 10 languages included",
      "Exclusive access to Product Launch Video Kits",
      "Access to premium custom animation",
      "Monthly creative strategy session",
      "Dedicated creative support for ongoing campaigns",
    ],
  },
];

export const ENTERPRISE = {
  kicker: "Enterprise · 25+ videos a month",
  title: "Need more than 25 videos a month? We'll build a team around you.",
  points: [
    "More than 25 custom videos a month at volume pricing",
    "A dedicated production team and creative director",
    "Priority turnaround and localisation for every market",
    "Custom contract, invoicing and security review",
  ],
};

export const TERMS = {
  guarantee:
    "First-video guarantee: if you're not happy with your first video after its revision rounds, we refund your first month.",
  billing:
    "Billed monthly and cancel anytime before your next billing date. Prefer a break? Pause your plan for one month a year instead. Pay annually and get 2 months free. Unused credits roll over for two months.",
};

export const SINGLE = {
  kicker: "Not ready for a plan?",
  title: "Try one video first.",
  price: "$497",
  points: ["Up to 60 seconds", "Delivered in 48 hours", "2 rounds of revisions"],
};

// Rows for the plan comparison table: [label, Create, Amplify, Expand].
// `true` renders a tick, `false` a dash.
export const COMPARE = [
  ["Price per month", "$1,499", "$3,499", "$7,499"],
  ["Video credits per month", "4", "10", "25"],
  ["Effective price per video", "$374.75", "$349.90", "$299.96"],
  ["Turnaround", "5 business days", "48 hours", "24 hours"],
  ["Languages included", "1", "3", "10"],
  ["16:9, 9:16 and 1:1 cuts", false, true, true],
  ["AI avatar of your founder", "Add-on", true, true],
  ["Release notes → update videos", false, true, true],
  ["Custom 2D hero explainers", false, true, true],
  ["Product Launch Video Kits", false, false, true],
  ["Dedicated campaign support", false, false, true],
  ["Creative director", "Shared", "Dedicated", "Dedicated"],
  ["Shared Slack channel", false, true, true],
  ["Monthly strategy call", false, false, true],
];

export const CREDITS = {
  title: "What one credit",
  accent: "gets you.",
  lead: "Credits keep things simple: pick the kind of video, spend the credits, and we take it from brief to final file.",
  items: [
    {
      credits: 1,
      title: "Essential Video",
      text: "Brand-aligned videos up to 60 seconds. Ideal for product demos, feature updates, ads and onboarding.",
      tone: "teal",
    },
    {
      credits: 4,
      title: "Custom 2D Hero Explainer",
      text: "Bespoke visual direction, original illustrations and handcrafted animation. Amplify and Expand.",
      tone: "coral",
    },
    {
      credits: 8,
      title: "Product Launch Video Kit",
      text: "A flagship product video, promotional cutdowns and animated website assets. Expand only.",
      tone: "orange",
    },
  ],
  addOns: [
    { label: "Extra credit", price: "$375" },
    { label: "Extra language", price: "$99 per video" },
    { label: "AI avatar setup on Create", price: "$500 one-time" },
  ],
};

export const VERSUS = {
  title: "How we compare to",
  accent: "freelancers and agencies.",
  columns: ["Creative Triplet", "Freelancers", "Traditional agency"],
  rows: [
    ["Price per video", "$300–$375 on a plan · $497 single (up to 60s each)", "$500–$5,000", "$5,000–$50,000+"],
    ["Turnaround", "24 hours to 5 business days", "1–3 weeks", "4–10 weeks"],
    ["Script, storyboard, voiceover", "Included", "Often extra", "Included"],
    ["Human creative review", "Every video", "Depends on the seller", "Yes"],
    ["Consistent brand across videos", "Brand kit reused every time", "Varies", "Yes"],
  ],
};

export const FAQ = {
  title: "Pricing",
  accent: "questions.",
  // The five questions visitors ask most. More are in FAQ_MORE, not shown for now.
  items: [
    {
      q: "How much does an explainer video cost?",
      a: "A single AI-assisted explainer video up to 60 seconds is $497, delivered in 48 hours. For ongoing video, our plans are Create ($1,499/mo for 4 videos), Amplify ($3,499/mo for 10 videos in 48 hours) and Expand ($7,499/mo for 25 videos), which works out at $300–$375 per video. Script, storyboard, voiceover and revisions are always included, and a creative director reviews every video. By comparison, freelancers usually charge $500–$5,000 per video and traditional agencies $5,000–$50,000 or more.",
    },
    {
      q: "What's the difference between Essential and Custom videos?",
      a: "Essential videos use our streamlined, AI-assisted production workflow to deliver brand-aligned content efficiently. Custom videos are designed and animated from scratch, with bespoke art direction, original illustrations and greater creative flexibility.",
    },
    {
      q: "How fast will I get my videos?",
      a: "5 business days on Create, 48 hours on Amplify and 24 hours on Expand, counted from when we have your request and anything it needs. Hero explainers take longer, and we agree the delivery date with you up front.",
    },
    {
      q: "Is this just AI video?",
      a: "No. AI speeds up the groundwork, such as script drafts, storyboards, animation and voice, which is what keeps the price low and the turnaround fast. Every video is still directed and approved by our in-house creative team, and custom 2D hero explainers are animated by hand.",
    },
    {
      q: "Can I cancel?",
      a: "Yes. Plans are billed monthly and you can cancel any time before your next billing date, or pause for one month a year instead. Annual plans get 2 months free and can be cancelled within 90 days for a refund of the unused months. Unused credits roll over for two months.",
    },
  ],
};

export const FAQ_MORE = [
  {
    q: "What's included in the Product Launch Video Kit?",
    a: "The kit includes one premium 60 second product video, 3 promotional cutdowns for social media and ads, and 3 animated GIFs or website assets. We handle everything from creative direction and scriptwriting to custom design, animation and sound design. Available for 8 credits on the Expand plan.",
  },
  {
    q: "What is a video credit?",
    a: "One credit buys one finished video up to 60 seconds: an explainer, product demo, feature update, ad or onboarding clip. Bigger pieces use more credits: a custom 2D hero explainer is 4 credits and a Product Launch Video Kit is 8.",
  },
  {
    q: "Can I get a refund?",
    a: "Yes. If you're not happy with your first video after its revision rounds, we refund your first month. You can also get a full refund within 7 days of your first monthly payment (14 days on annual) if no credits have been used. A single video is refunded if you cancel before production starts or if we deliver late.",
  },
  {
    q: "Can I try you before subscribing?",
    a: "Yes. Order a single video up to 60 seconds for $497, delivered in 48 hours, before you commit to a plan.",
  },
  {
    q: "Do you still make custom explainer videos?",
    a: "Yes, as part of a plan. Custom 2D hero explainers (4 credits) are available on Amplify and Expand, and Product Launch Video Kits (8 credits) on Expand.",
  },
  {
    q: "Who owns the videos?",
    a: "You do. Every finished video is yours outright to use anywhere: your website, ads, social channels and sales decks, with no extra licensing fees.",
  },
];

// Client logos under the plans, the same ones as on the home page. width/height
// are each file's natural size.
export const CLIENTS = {
  title: "Trusted by Fortune 500",
  accent: "and VC-backed startups.",
  text: "From global healthcare and technology brands to startups raising their next round.",
  logos: [
    { name: "Pfizer", src: "/images/option-2/clients/01.png", width: 235, height: 98 },
    { name: "Takeda", src: "/images/option-2/clients/02.png", width: 204, height: 69 },
    { name: "Baxter", src: "/images/option-2/clients/03.png", width: 209, height: 35 },
    { name: "GoDaddy", src: "/images/option-2/clients/04.png", width: 232, height: 53 },
    { name: "Philips", src: "/images/option-2/clients/05.png", width: 227, height: 42 },
    { name: "Janssen", src: "/images/option-2/clients/06.png", width: 210, height: 130 },
    { name: "DHL", src: "/images/option-2/clients/07.png", width: 210, height: 44 },
    { name: "Fundmetric", src: "/images/option-2/clients/08.png", width: 542, height: 158 },
    { name: "Neura Health", src: "/images/option-2/clients/09.png", width: 1351, height: 235 },
    { name: "Schoox", src: "/images/option-2/clients/10.png", width: 386, height: 96 },
    { name: "Scania", src: "/images/option-2/clients/11.png", width: 205, height: 119 },
    { name: "P&G", src: "/images/option-2/clients/12.png", width: 179, height: 80 },
    { name: "Microsoft", src: "/images/option-2/clients/13.png", width: 187, height: 109 },
    { name: "Xbox", src: "/images/option-2/clients/14.png", width: 138, height: 111 },
    { name: "Johnson & Johnson", src: "/images/option-2/clients/15.png", width: 114, height: 103 },
    { name: "Huawei", src: "/images/option-2/clients/16.png", width: 118, height: 123 },
    { name: "Novi Labs", src: "/images/option-2/clients/17.png", width: 613, height: 200 },
    { name: "EY", src: "/images/option-2/clients/18.png", width: 126, height: 130 },
    { name: "BillionToOne", src: "/images/option-2/clients/19.png", width: 432, height: 130 },
    { name: "Yscript", src: "/images/option-2/clients/20.png", width: 318, height: 200 },
  ],
};

// Portfolio under the hero. The first video is shown large and plays on a
// silent loop. `title` and `kind` are only used in the player and by screen readers.
export const PORTFOLIO = {
  title: "Videos we've",
  accent: "shipped.",
  lead: "Explainers, product videos, promos and teasers for SaaS and tech teams. Pick one and press play.",
  videos: [
    { id: "1255640393", hash: "4c4ad54bed", title: "SaaS showreel", kind: "Showreel", loop: true },
    {
      id: "yt-OF7i0mWq_YU",
      youtube: "OF7i0mWq_YU",
      title: "Azoma",
      kind: "Explainer",
      image: "/images/work/youtube/OF7i0mWq_YU-2.jpg",
    },
    {
      id: "yt-LDTuwR7oIbI",
      youtube: "LDTuwR7oIbI",
      title: "Zeil",
      kind: "Product video",
      image: "/images/work/youtube/LDTuwR7oIbI.jpg",
    },
    {
      id: "yt-QLWfwOo1jSY",
      youtube: "QLWfwOo1jSY",
      title: "SMS MailChimp",
      kind: "Explainer",
      image: "/images/work/youtube/QLWfwOo1jSY.jpg",
    },
    {
      id: "yt-3RUKnSGWtsw",
      youtube: "3RUKnSGWtsw",
      title: "Cast Magic",
      kind: "Explainer",
      image: "/images/work/youtube/3RUKnSGWtsw.jpg",
    },
    {
      id: "yt-T_GyUvOmwEM",
      youtube: "T_GyUvOmwEM",
      title: "Lens AI",
      kind: "Promo video",
      image: "/images/work/youtube/T_GyUvOmwEM.jpg",
    },
    {
      id: "yt-hbuWVTVHYgM",
      youtube: "hbuWVTVHYgM",
      title: "Marnix AI",
      kind: "Explainer",
      image: "/images/work/youtube/hbuWVTVHYgM.jpg",
    },
    {
      id: "yt-F9e3KkzDl1w",
      youtube: "F9e3KkzDl1w",
      title: "Novi Basin Intelligence",
      kind: "Teaser",
      image: "/images/work/youtube/F9e3KkzDl1w.jpg",
    },
    {
      id: "yt-0pgHU513eBA",
      youtube: "0pgHU513eBA",
      title: "MAJC",
      kind: "Brand video",
      image: "/images/work/youtube/0pgHU513eBA.jpg",
    },
  ],
};

export const CONTACT = {
  title: "Let's",
  accent: "ship it.",
  text: "Tell us about your product and who it's for. Within one business day we'll reply with ideas, the right plan for you and next steps.",
};
