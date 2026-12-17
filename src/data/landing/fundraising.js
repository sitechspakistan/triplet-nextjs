// Fundraising landing page (/fundraising-videos). Not linked from the menu and
// not in sitemap.xml. Keep prices off this page.

const fundraising = {
  path: "/fundraising-videos",
  name: "Fundraising videos",
  seo: {
    title: "Fundraising Videos for Startups | Creative Triplet",
    description:
      "Investor explainer videos for startups raising Seed to Series D. We turn complex products into short, clear stories for your deck, outreach and partner meetings.",
  },

  hero: {
    tag: "Investor explainer videos",
    title: "Make investors",
    accent: "get it in 60 seconds.",
    lead: "Investors don't fund what they don't understand. We turn complex products into short, clear videos for your deck, your outreach and the partner meeting.",
    secondary: { href: "#rounds", label: "See who raised" },
    // Looping reel on the right (Vimeo id + privacy hash).
    videos: [
      { id: "1098294723", hash: "dc0162c167", title: "BillionToOne" },
      { id: "1098286335", hash: "64b067f8f8", title: "Novi Labs" },
      { id: "1098292977", hash: "af5a72a31b", title: "Neura Health" },
    ],
  },

  rounds: {
    title: "Complex products.",
    accent: "Funded rounds.",
    lead: "Our clients have raised more than $850M. Here are three of them, and the part we helped explain.",
    items: [
      {
        client: "BillionToOne",
        field: "Biotech",
        amount: "$130M",
        round: "Series D, oversubscribed",
        text: "Molecular-counting technology, turned into an investment story. The video was featured in their Series D deck.",
        video: { id: "1098294723", hash: "dc0162c167" },
      },
      {
        client: "Novi Labs",
        field: "Energy AI",
        amount: "$35M",
        round: "Private equity round",
        text: "Three videos that show how its forecasting and analytics replace legacy oil and gas research tools.",
        video: { id: "1098286335", hash: "64b067f8f8" },
      },
      {
        client: "Neura Health",
        field: "Healthtech",
        amount: "$8M",
        round: "Seed",
        text: "A set of care-pipeline videos, from migraine treatment to dementia workflows.",
        video: { id: "1098292977", hash: "af5a72a31b" },
      },
    ],
    note: "Each company raised its own round. Our video was one part of how it told its story.",
  },

  // `seconds` sets each part's width on the timeline; together they make 60.
  pitch: {
    title: "Your whole pitch,",
    accent: "in one minute.",
    lead: "Every second has a job. This is the shape we start from, then we fit it to your product and your round.",
    beats: [
      {
        name: "Problem",
        seconds: 10,
        tone: "coral",
        title: "One person, one costly problem.",
        text: "We open on someone your investor can picture, stuck with the thing you fix.",
      },
      {
        name: "Why now",
        seconds: 8,
        tone: "orange",
        title: "The change that opened the door.",
        text: "New technology, new rules or new habits. The reason this works today and didn't five years ago.",
      },
      {
        name: "How it works",
        seconds: 16,
        tone: "teal",
        title: "Your technology in one clear picture.",
        text: "The longest part, because it's the hardest thing to show on a slide. Motion does what a diagram can't.",
      },
      {
        name: "Traction",
        seconds: 10,
        tone: "coral",
        title: "Your numbers, made to stick.",
        text: "Customers, growth or results on screen, one at a time, so they're remembered after the call.",
      },
      {
        name: "Vision",
        seconds: 10,
        tone: "orange",
        title: "What the world looks like when you win.",
        text: "The size of the opportunity, told as a future people want to be part of.",
      },
      {
        name: "The ask",
        seconds: 6,
        tone: "teal",
        title: "One clear next step.",
        text: "We close on your name, your line and what you want the viewer to do.",
      },
    ],
  },

  uses: {
    title: "One video,",
    accent: "every step of the raise.",
    items: [
      {
        icon: "megaphone",
        tone: "coral",
        title: "First email",
        text: "One link tells your story before anyone opens the deck.",
      },
      {
        icon: "person",
        tone: "orange",
        title: "First meeting",
        text: "Play it in the opening minute, then spend the call on real questions.",
      },
      {
        icon: "boards",
        tone: "teal",
        title: "Partner meeting",
        text: "Your champion shares it with partners you haven't met, and the story stays the same.",
      },
      {
        icon: "screen",
        tone: "coral",
        title: "Demo day",
        text: "A sharp opening that gets the room looking up from their phones.",
      },
    ],
  },

  steps: {
    title: "From deck to video",
    accent: "in 3 to 4 weeks.",
    items: [
      {
        title: "Share your deck",
        text: "We go through it with you and find the part investors struggle with. That becomes the heart of the video.",
      },
      {
        title: "Approve the story",
        text: "You sign off the script, the storyboard and the design before we animate anything.",
      },
      {
        title: "Send it to investors",
        text: "Our in-house team animates it, adds voice and sound, and delivers it ready for your deck and your inbox.",
      },
    ],
  },

  faq: {
    title: "Founders ask us",
    accent: "before they raise.",
    items: [
      {
        q: "When should we start the video?",
        a: "About a month before your first investor emails go out. Most videos take 3 to 4 weeks from kickoff to final delivery. If your date is fixed, such as a demo day, tell us upfront and we'll plan the schedule around it.",
      },
      {
        q: "Our technology is complicated. Can you explain it properly?",
        a: "Yes. We've explained molecular counting, AI forecasting for energy and clinical care pathways. We ask a lot of questions at the start, and your expert checks the script before we design anything.",
      },
      {
        q: "What do you need from us?",
        a: "Your pitch deck, a call with a founder, your brand files and one person who can approve each stage. We write the script and the storyboard.",
      },
      {
        q: "Will a video get us funded?",
        a: "No video can promise that. Investors back the team, the market and the numbers. What a good video does is make sure they understand your product quickly, and that the story stays clear when it's passed on without you in the room.",
      },
      {
        q: "Can we use it after the round closes?",
        a: "Yes. Founders also use these videos on their homepage, in sales calls and when hiring. Tell us early if you plan to, and we'll write the ending so it's easy to swap.",
      },
    ],
  },

  contact: {
    title: "Raising soon?",
    accent: "Let's talk.",
    text: "Tell us what you're building and when you plan to raise. We'll reply within one business day with ideas for your story.",
    brief: "What are you building, what stage are you at and when do you plan to raise?",
    service: "Fundraising video",
  },
};

export default fundraising;
