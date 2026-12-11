const product = {
  slug: "product-videos",
  name: "Product videos",
  seo: {
    title: "Product Video Production Company | Creative Triplet",
    description:
      "Animated product demo videos that don't just show, they sell. We break complex features into clear, visual stories that help buyers understand your product and take the next step.",
  },
  hero: {
    tags: ["Product demos", "3D and 2D animation", "Motion graphics", "Custom, never templates"],
    title: "Product videos that don't just show.",
    accent: "They sell, convert and grow.",
    lead: "We turn your product's story into a video that leaves viewers wanting more. Complex features become bite-sized, visual stories that show your product's value clearly, so buyers understand it faster and are ready to take the next step.",
    // Looping reel in the hero (Vimeo id + privacy hash).
    videos: [
      { id: "1254694986", hash: "55c8ff2adc", title: "Live Care" },
      { id: "1254695438", hash: "9baeb0f8df", title: "Verisense" },
      { id: "1254695956", hash: "30c2140397", title: "Backup Brush" },
      { id: "1254696484", hash: "fdc850562e", title: "Iron Dure" },
    ],
  },
  what: {
    shape: "cube",
    title: "What is a",
    accent: "product video?",
    definition:
      "A product video shows what your product does, how it works and why it's worth buying. It focuses on the features and outcomes your buyers care about, and turns them into a short visual story, usually in 60 to 120 seconds.",
    text: "Viewers spend more time on a page with video, and many are far more likely to buy after watching a product demo. A strong product video answers buyers' questions before a sales call, and keeps doing it on your site, in your decks and at every trade show.",
  },
  types: {
    title: "Product videos",
    accent: "for every kind of buyer.",
    intro:
      "Whether you sell software, hardware or a scientific breakthrough, we pick the format that makes your product easiest to understand.",
    items: [
      {
        icon: "cube",
        tone: "teal",
        title: "Product demo videos",
        text: "A clear walkthrough of what your product does and the outcomes it delivers, built around your buyer's questions.",
      },
      {
        icon: "chart",
        tone: "coral",
        title: "Platform and workflow videos",
        text: "Complex, data-heavy B2B workflows visualised step by step, so buyers see how everything fits together.",
      },
      {
        icon: "atom",
        tone: "orange",
        title: "Deep tech visualisations",
        text: "Science, hardware and infrastructure translated into clear visuals for investors, partners and buyers.",
      },
      {
        icon: "spark",
        tone: "teal",
        title: "Launch and feature videos",
        text: "Make every launch land with a short, punchy video that shows what's new and why it matters.",
      },
      {
        icon: "phone",
        tone: "coral",
        title: "App and SaaS demos",
        text: "Animated UI walkthroughs that move viewers from discovery to sign-up.",
        link: { href: "/services/app-demo-videos", label: "See app demo videos" },
      },
      {
        icon: "person",
        tone: "orange",
        title: "Story-led product explainers",
        text: "Character-led stories that show the problem first, so your product arrives as the obvious answer.",
        link: { href: "/services/explainer-videos", label: "See explainer videos" },
      },
    ],
  },
  cases: {
    title: "Product videos",
    accent: "that moved the needle.",
    featured: {
      href: "/work",
      image: "/images/home/services/deep-tech.webp",
      alt: "Illustrated scientist in a lab with an mRNA document, microscope and test tubes",
      tags: ["Biotech", "Deep tech visualisation", "Character animation"],
      title: "Making lab science clear",
      accent: "for buyers and investors",
      text: "Lab workflows and mRNA science, illustrated scene by scene so non-specialists understand what the product does and why it matters.",
    },
    results: ["billiontoone", "novi", "neura"],
  },
  live: {
    title: "A product video that",
    accent: "keeps on selling.",
    text: "Built once, your product video works across every channel where buyers research, compare and decide.",
    rows: [
      ["Product pages", "Sales decks", "Trade shows", "Launch campaigns", "Partner portals"],
      ["Investor updates", "Social ads", "Email campaigns", "Customer success", "Landing pages"],
    ],
  },
  faq: {
    title: "Product video",
    accent: "questions, answered.",
    items: [
      {
        q: "What is a product video?",
        a: "A product video shows what your product does, how it works and why it's worth buying. It turns features and outcomes into a short visual story, so buyers understand your product faster.",
      },
      {
        q: "How long should a product video be?",
        a: "Most product demo videos work best at 60 to 120 seconds. Short launch or social cuts can be 15 to 30 seconds. We'll recommend a length based on your audience and where the video will live.",
      },
      {
        q: "Can you show a product that's still in development?",
        a: "Yes. Animation lets us show your product before it's finished, or simplify parts that are hard to film, like data, software internals or microscopic science.",
      },
      {
        q: "How long does it take to make a product video?",
        a: "Our standard turnaround is 3 to 4 weeks, from brainstorming to final animation. If you're working towards a launch date, tell us upfront and we'll plan around it.",
      },
      {
        q: "How much does a product video cost?",
        a: "The cost depends on the length, the animation style and how complex the product is. Share a short brief and your budget range, and we will send you a quote.",
      },
      {
        q: "Will we be involved during production?",
        a: "Yes. You review and approve the script and storyboard before animation begins, and you can give feedback at each stage, so the final video is exactly what you expected.",
      },
    ],
  },
  contact: {
    accent: "product video.",
    text: "Tell us about your product and who buys it. We'll come back with ideas and a quote, or book a free creative session to talk it through.",
    brief: "What does your product do, and who needs to buy it?",
  },
};

export default product;
