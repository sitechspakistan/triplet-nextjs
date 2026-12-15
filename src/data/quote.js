import { PLANS } from "./pricing";

const quotePage = {
  seo: {
    title: "Get a Free Explainer Video Quote | Creative Triplet",
    description:
      "Tell us about your video and budget and get a custom quote within one business day, plus a free script. It takes under a minute, with no commitment.",
  },
  hero: {
    title: "In need of video?",
    accent: "Let's plan it.",
    lead: "Our production team will answer your questions and put together a custom plan that fits your goals and budget. We'll even write a script for your video, for free.",
    next: [
      {
        title: "We reply within one business day",
        text: "A producer reads your brief and comes back with questions, not a sales pitch.",
      },
      { title: "Free creative session", text: "We talk through your audience, message and style options together." },
      { title: "Your plan and a free script", text: "A clear quote, timeline and the first draft of your script." },
    ],
  },
  // `value` is what gets emailed, so it stays readable.
  types: [
    { value: "Explainer video", icon: "bulb", tone: "teal", text: "Make a complex idea simple" },
    { value: "Brand video", icon: "megaphone", tone: "coral", text: "Tell your story and values" },
    { value: "Training video", icon: "cap", tone: "orange", text: "Teach skills that stick" },
    { value: "Product video", icon: "cube", tone: "teal", text: "Show what it does and why" },
    { value: "App demo video", icon: "phone", tone: "coral", text: "Walk users through your app" },
    { value: "Not sure, suggest one", icon: "spark", tone: "orange", text: "We'll recommend a format" },
  ],
  // Used by this page's form and the contact form at the bottom of pages.
  budgets: ["$1,500 – $3,000", "$3,000 – $5,000", "$5,000 – $7,000", "$7,000 – $10,000", "$10,000+", "Not sure yet"],
  // Every form asks for one of these first. AI-assisted lists the monthly plans
  // in place of budgets; Custom asks which video, then uses the budgets above.
  kinds: [
    {
      value: "AI-assisted videos",
      icon: "spark",
      tone: "teal",
      text: "Brand-aligned videos on a monthly plan, delivered fast",
      budgets: [
        ...PLANS.map(({ name, price }) => `${name} · $${price.toLocaleString("en-US")}/mo`),
        "Single video · $497",
        "Not sure yet",
      ],
    },
    {
      value: "Custom videos",
      icon: "frame",
      tone: "coral",
      text: "Designed and animated from scratch, with bespoke art direction",
      videos: ["Explainer video", "Brand video", "Training video", "Product video", "App demo video", "Not sure"],
    },
  ],
};

export default quotePage;
