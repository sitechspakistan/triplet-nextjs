const quotePage = {
  seo: {
    title: "Get a Quote | Creative Triplet",
    description:
      "In need of video? Our production team can answer your questions and create a custom plan that fits your needs. We'll even write a script for your video, for free.",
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
  budgets: ["$1,500 – $3,000", "$3,000 – $7,000", "$7,000 – $10,000", "$10,000+", "Not sure yet"],
  // Budget dropdown in the contact form at the bottom of pages.
  contactBudgets: [
    "$1,500 – $3,000",
    "$3,000 – $5,000",
    "$5,000 – $7,000",
    "$7,000 – $10,000",
    "$10,000+",
    "Not sure yet",
  ],
};

export default quotePage;
