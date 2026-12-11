// Content shared by every service page. Page-specific copy lives next to this
// file (explainer.js, app-demo.js, ...) and is merged in by index.js.

// The live address, with "www": the bare domain redirects here.
export const SITE_URL = "https://www.creativetriplet.com";

export const STUDIO = {
  email: "info@creativetriplet.com",
  phones: [{ label: "+1 (817) 753 4447", href: "tel:+18177534447", schema: "+1-817-753-4447" }],
  city: "Fort Worth, Texas, USA",
  // `icon` names an icon in components/site/SocialIcons.js.
  social: [
    { label: "LinkedIn", icon: "linkedin", href: "https://www.linkedin.com/company/creativetriplet/" },
    { label: "Instagram", icon: "instagram", href: "https://www.instagram.com/creativetriplet/" },
    { label: "Facebook", icon: "facebook", href: "https://www.facebook.com/creativetriplet/" },
    { label: "YouTube", icon: "youtube", href: "https://www.youtube.com/@CreativeTriplet" },
    { label: "Vimeo", icon: "vimeo", href: "https://vimeo.com/creativetriplet" },
    { label: "Clutch", icon: "clutch", href: "https://clutch.co/profile/creative-triplet" },
  ],
  clutch: "https://clutch.co/profile/creative-triplet",
};

/** The four service pages, in menu order. `image` is used on the services index. */
export const SERVICE_LINKS = [
  {
    slug: "explainer-videos",
    label: "Explainer videos",
    href: "/services/explainer-videos",
    image: "/images/home/ldj-frame.webp",
    text: "Custom 2D and motion graphics stories that make complex ideas simple.",
    tone: "orange",
  },
  {
    slug: "app-demo-videos",
    label: "App demo videos",
    href: "/services/app-demo-videos",
    image: "/images/home/services/product-demo.webp",
    text: "Short walkthroughs that turn app store visitors into active users.",
    tone: "coral",
  },
  {
    slug: "product-videos",
    label: "Product videos",
    href: "/services/product-videos",
    image: "/images/home/services/platform-workflows.webp",
    text: "Features broken into clear, visual stories that move buyers to act.",
    tone: "teal",
  },
  {
    slug: "training-videos",
    label: "Training videos",
    href: "/services/training-videos",
    image: "/images/home/services/onboarding.webp",
    text: "Animated lessons your team actually finishes, and remembers.",
    tone: "orange",
  },
];

export const WHY = {
  text: "We're a team of dedicated professionals focused on results. We've partnered with more than a thousand businesses, from early-stage startups to major brands like Microsoft, GoDaddy and P&G, and we take the time to understand each brand and audience before we draw a single frame.",
  reasons: [
    {
      icon: "target",
      tone: "teal",
      title: "Built to convert",
      text: "We map the script to what your buyers, users or investors need to hear, with a clear next step at the end.",
    },
    {
      icon: "smile",
      tone: "coral",
      title: "Made for your brand",
      text: "Custom characters, illustration and motion in your colours and voice. Never a template with your logo dropped in.",
    },
    {
      icon: "frame",
      tone: "orange",
      title: "You see it before it moves",
      text: "You review the script and the storyboard before animation starts, so the final video is exactly what you expected.",
    },
    {
      icon: "check",
      tone: "navy",
      title: "One in-house team",
      text: "Script, design and animation all happen with our core studio team. No freelancers, no hand-offs.",
    },
  ],
};

export const PROCESS = {
  turnaround: "3 to 4 weeks",
  text: "We handle every step for you. You stay in control at each review, and nothing gets animated until you've signed off.",
  steps: [
    {
      icon: "bulb",
      tone: "teal",
      title: "Brainstorming",
      text: "A free creative session to find the story, the audience and the one message that matters most.",
    },
    {
      icon: "lines",
      tone: "coral",
      title: "Scriptwriting",
      text: "We write the script around what your viewers need to hear, then refine it with you until it's right.",
    },
    {
      icon: "boards",
      tone: "orange",
      title: "Storyboarding",
      text: "Every scene sketched out for your review and feedback, before a single frame is animated.",
    },
    {
      icon: "play",
      tone: "orange",
      title: "Animation",
      text: "Custom illustration and motion bring the story to life, ready for your site, sales deck or campaign.",
    },
  ],
};

/** Result cards. Each page picks three by key. `bg` is the card colour. */
export const RESULTS = {
  billiontoone: {
    sector: "Biotech",
    client: "BillionToOne",
    stat: "$130M",
    text: "Raised in an oversubscribed Series D, with our explainer featured in the deck.",
    bg: "var(--teal)",
  },
  neura: {
    sector: "Healthtech",
    client: "Neura Health",
    stat: "2.6x ROI",
    text: "In ER savings, explained to employers, health plans and patients.",
    bg: "var(--orange)",
  },
  schoox: {
    sector: "Learning SaaS",
    client: "Schoox",
    stat: "3,500+",
    text: "Clients worldwide, learning with AI skills mapping and microlearning.",
    bg: "var(--coral)",
  },
  novi: {
    sector: "Energy AI",
    client: "Novi Labs",
    stat: "$35M",
    text: "Raised after enterprise deals with Shell and Fidelity.",
    bg: "var(--paper)",
  },
  fundmetric: {
    sector: "Nonprofit SaaS",
    client: "Fundmetric",
    stat: "+20%",
    text: "More donations for the nonprofits using its platform.",
    bg: "#7b93fc",
  },
};
