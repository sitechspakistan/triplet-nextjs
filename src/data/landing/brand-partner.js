// Content of the /brand-partner landing page.

const poster = (id) => `/images/classic/posters/${id}.jpg`;

const brandPartner = {
  path: "/brand-partner",
  name: "Brand partner",
  seo: {
    title: "Brand Partner: From Logo to Running Business | Creative Triplet",
    description:
      "Logo, look, website, films, launch and monthly marketing for your business, from one in-house team of 30+ creatives. Rated 5.0 on Clutch. Book a free session.",
  },
  // Listed in the page's structured data.
  offers: [
    "Brand strategy and naming",
    "Logo and brand identity",
    "Website and online store",
    "Film and motion",
    "Launch and advertising",
    "Content and social",
    "Sales material and follow-up",
    "Day-to-day operations support",
  ],

  hero: {
    tag: "Brand development studio since 2016",
    title: "From logo to",
    accent: "running business.",
    lead: "One team for your name, look, website, films, launch and monthly marketing.",
    secondary: { href: "#services", label: "See what we do" },
  },

  // Shown above the client logos every page shares (CLIENTS in data/pricing.js).
  clients: {
    title: "1,000+ businesses",
    accent: "since 2016.",
    text: "Some you’ll know.",
  },

  // The order matches the drawings in lib/engraving/shapes.js (SERVICE_SHAPES).
  services: {
    title: "Six services,",
    accent: "one team.",
    lead: "Take all six, or only the one you need today. Add them to your quote as you go.",
    items: [
      {
        name: "Logo",
        text: "A name and a mark people remember.",
        list: [
          "Business name and tagline",
          "Logo design",
          "Business cards and stationery",
          "Who you sell to, and why they choose you",
        ],
      },
      {
        name: "Look",
        text: "One clear style, so people know it’s you before they read the name.",
        list: [
          "Colours and lettering",
          "Photo and icon style",
          "Signs, cards and documents",
          "A simple guide for your team",
        ],
      },
      {
        name: "Website",
        text: "A site that brings in orders, bookings and enquiries.",
        list: [
          "Company website or online store",
          "Words and pages written for you",
          "Bookings and payments",
          "Set up to be found on Google and AI search",
        ],
      },
      {
        name: "Film",
        text: "Videos that show people why they should buy.",
        list: [
          "Explainer and product videos",
          "App demos",
          "Brand and launch films",
          "Short clips for social media and ads",
        ],
      },
      {
        name: "Launch",
        text: "Everything goes live together and brings in your first customers.",
        list: [
          "Launch plan and date",
          "Ads for Google, Instagram and Facebook",
          "Social media pages set up and filled",
          "Posters, flyers and event material",
        ],
      },
      {
        name: "Running",
        text: "Steady marketing every month, so sales keep coming.",
        list: [
          "Monthly posts, emails and new ads",
          "Follow-up that brings customers back",
          "Sales presentations and staff training videos",
          "Website care and a monthly sales report",
        ],
      },
    ],
    limit: {
      label: "What we leave to your accountant and lawyer:",
      text: "company registration, tax, licences and legal advice. We’ll plan the launch around their dates.",
    },
  },

  suppliers: {
    before: {
      title: "Seven suppliers means",
      accent: "28 conversations.",
      text: "Hire everyone separately and you become the project manager. Every handover is a new brief, a new file and a new opinion on the logo.",
    },
    after: {
      title: "One team means",
      accent: "one conversation.",
      text: "The same seven skills, already used to working together. Your producer runs the plan and brings you the decisions that matter.",
    },
    // Seven names: the drawing has seven strands.
    names: ["Strategist", "Designer", "Writer", "Developer", "Video studio", "Ad buyer", "Social"],
  },

  films: {
    title: "Films our clients",
    accent: "put to work.",
    lead: "From first explainers to training for global teams.",
    items: [
      {
        id: "1254682581",
        hash: "57a40395fa",
        title: "Physics for Food",
        kind: "Explainer video",
        image: poster("1254682581"),
      },
      {
        id: "yt-LDTuwR7oIbI",
        youtube: "LDTuwR7oIbI",
        title: "Zeil",
        kind: "Product video",
        image: "/images/work/youtube/LDTuwR7oIbI.jpg",
      },
      { id: "1254683498", hash: "5b0af1bd7d", title: "Thrive", kind: "Explainer video", image: poster("1254683498") },
      { id: "1254689048", hash: "bccee34458", title: "Lens AI", kind: "App demo", image: poster("1254689048") },
      {
        id: "1254692988",
        hash: "3817499415",
        title: "4DX, Bridgestone",
        kind: "Training video",
        image: poster("1254692988"),
      },
    ],
  },

  // `figure` is drawn from the characters in lib/engraving/shapes.js.
  results: [
    {
      figure: "2.6x",
      name: "Neura Health",
      text: "Videos for employers and health plans, showing the 2.6x return in emergency-room savings the service delivers.",
    },
    {
      figure: "135",
      name: "Schoox",
      text: "Three videos for a learning platform now used by more than 3,500 clients across 135 countries.",
      link: { href: "/work/schoox-saas-explainer-videos", label: "Read the case study" },
    },
  ],

  timeline: {
    title: "First designs in two weeks.",
    accent: "First launch pieces in four.",
    lead: "Have a date in mind? We’ll plan backwards from it.",
    steps: [
      {
        name: "Discover",
        when: "Day 1",
        get: "A free brand session and an honest read on what you already have.",
        need: "Your goals, your customers and anything you’ve made so far.",
      },
      {
        name: "Define",
        when: "Week 1",
        get: "Positioning and messaging, agreed before any design starts.",
        need: "A decision-maker in the room.",
      },
      {
        name: "Design",
        when: "Week 2",
        get: "Identity, scripts, storyboards and style frames to react to.",
        need: "One round of combined feedback.",
      },
      {
        name: "Deliver",
        when: "Weeks 3 to 4",
        get: "The first finished pieces: your film, your pages, your ads.",
        need: "Final sign-off, plus logins for anything going live.",
      },
      {
        name: "Drive",
        when: "Every month after",
        get: "A steady plan of new work, shaped by what’s performing.",
        need: "A monthly call to set priorities.",
      },
    ],
  },

  ways: {
    title: "Three ways",
    accent: "to work with us.",
    lead: "Every quote is free and lists what’s included, when it lands and what it costs before any work begins.",
    items: [
      {
        figure: "@one",
        name: "One launch",
        text: "A defined set of pieces, delivered by a date.",
        list: [
          "Best for a new business, rebrand or product launch",
          "Pick any of the six services, or all of them",
          "All files handed over at the end",
        ],
        terms: "Quoted per project",
        cta: "Quote my launch",
      },
      {
        figure: "@loop",
        name: "Monthly partner",
        text: "Your marketing team, without hiring one.",
        list: [
          "Best once the brand exists and needs feeding",
          "New work every month across video, web, social and sales",
          "A monthly call and a report on what’s working",
        ],
        terms: "Monthly fee, set by how much you need",
        cta: "Plan my month",
      },
      {
        figure: "@team",
        name: "Dedicated team",
        text: "A named group working only on your brand.",
        list: [
          "Best for larger companies and several markets",
          "Training, campaigns and languages at scale",
          "Works alongside your in-house marketers",
        ],
        terms: "Quoted by team size",
        cta: "Build my team",
      },
    ],
    videoOnly: {
      text: "Only need video? AI-assisted video plans start at $1,499 a month.",
      link: { href: "/get-a-quote", label: "Get a video quote" },
    },
  },

  team: {
    figure: "30+",
    title: "creatives in-house.",
    accent: "The people you meet are the people who make it.",
    lead: "Based in Fort Worth, Texas and working with clients worldwide. We don’t pass your work to freelancers.",
    roles: [
      { name: "Brand strategist", text: "Finds the position worth owning" },
      { name: "Creative director", text: "Keeps every piece looking like one brand" },
      { name: "Identity designers", text: "Logo, type, colour and guidelines" },
      { name: "Copywriters", text: "Scripts, pages, ads and posts" },
      { name: "Animators", text: "Explainers, demos and launch films" },
      { name: "Web developers", text: "Sites, stores and landing pages" },
      { name: "Voice and sound", text: "Narration, music and sound design" },
      { name: "Producer", text: "Your one point of contact" },
    ],
  },

  reviews: {
    figure: "5.0",
    text: "Our average rating on Clutch, from the clients who hired us.",
    items: [
      {
        quote:
          "Creative Triplet turns our visions into reality and creates content that perfectly aligns with our style and needs.",
        by: "Creative Director, Gravity Video",
      },
      {
        quote: "It is their excellent project management that makes working with Creative Triplet a dream.",
        by: "Director, Graphic Design & Advertising Company",
      },
      { quote: "The videos took our courses to the next level.", by: "Lead Designer, Digital Marketing Agency" },
    ],
  },

  faq: {
    title: "Questions people",
    accent: "ask first.",
    items: [
      {
        q: "What does a brand partner actually do?",
        a: "A brand partner builds and runs everything customers see and use: the name, logo, website, videos, ads, sales material and monthly content. Creative Triplet does this with one in-house team, so you brief once and it all looks and sounds like the same company.",
      },
      {
        q: "I only have an idea. Is it too early?",
        a: "No. We can start with positioning and a name, then move on to the logo, website and launch. You’ll want your own accountant or lawyer for registration, tax and licences.",
      },
      {
        q: "We already have a brand. Can you work with it?",
        a: "Yes. We start from your guidelines, colours, type and past work, then extend them into video, web, social and sales material. If something is holding the brand back, we’ll tell you and suggest a fix.",
      },
      {
        q: "Do I have to take everything?",
        a: "No. Pick one service or all six. Many clients begin with a single explainer video and add branding, web or content later.",
      },
      {
        q: "How much does it cost?",
        a: "It depends on what you pick, so we quote each plan after a short call. The quote is free and shows what’s included, the timeline and the price. If you only need video, AI-assisted video plans start at $1,499 a month.",
      },
      {
        q: "How fast will we see the first work?",
        a: "Positioning and first designs usually come in the first two weeks. A custom video, designed and animated from scratch, usually takes 3 to 4 weeks. Tell us your launch date and we’ll plan backwards from it.",
      },
      {
        q: "How much of my time will it take?",
        a: "You approve each stage and join a regular call. Your producer handles the rest and brings you decisions, not status updates.",
      },
      {
        q: "Who owns the finished work?",
        a: "You do. Use it anywhere: your website, ads, social channels, sales decks and inside your product.",
      },
    ],
  },

  contact: {
    title: "Tell us about",
    accent: "your business.",
    lead: "We’ll reply within one business day with ideas for what to build first.",
    stages: ["I have an idea", "I have a brand that isn’t selling", "I’m running and want to grow"],
    placeholder: "What do you sell, who buys it, and is there a launch date?",
    service: "Brand partnership",
  },
};

export default brandPartner;
