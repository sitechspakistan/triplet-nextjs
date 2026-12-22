// Content of the /brand-partner landing page.

const poster = (id) => `/images/classic/posters/${id}.jpg`;
const thumb = (id) => `/images/work/youtube/${id}.jpg`;

const brandPartner = {
  path: "/brand-partner",
  name: "Brand partner",
  seo: {
    title: "Your In-House Brand Partner | Brand, Video & Web Design",
    description:
      "Strategy, identity, websites, animated video and monthly content from one in-house team of 30+ creatives. Rated 5.0 on Clutch, with $850M+ raised by our clients.",
  },

  hero: {
    tag: "Brand development studio since 2016",
    title: "Your whole brand, built by",
    accent: "one in-house team.",
    lead: "Strategy, identity, websites, animated video and steady content, from the studio behind explainer videos for teams that went on to raise $850M+.",
    secondary: { href: "#launch-calendar", label: "See what we make" },
    video: { id: "1255640393", hash: "4c4ad54bed", title: "Creative Triplet showreel" },
  },

  // The main section: a wall of everything we make. `art` picks the drawing in
  // LaunchWallArt.js. To show real work instead, add `image: "/images/…"`.
  // `watch` makes the tile open one of our videos in the lightbox.
  wall: {
    id: "launch-calendar",
    title: "Everything your launch calendar",
    accent: "keeps asking for.",
    lead: "One launch needs a film, a page, a deck, ads and a month of posts. Your team asks once, and it all comes back looking like the same brand.",
    filters: ["Brand", "Story", "Growth"],
    items: [
      {
        area: "film",
        group: "Story",
        title: "Product explainer",
        text: "The one film that makes people get it.",
        loop: { id: "1254683498", hash: "5b0af1bd7d", title: "Thrive explainer video" },
        watch: { id: "1254683498", hash: "5b0af1bd7d", title: "Thrive explainer video" },
      },
      {
        area: "clips",
        group: "Story",
        art: "clips",
        title: "Social cutdowns",
        text: "Your film, recut as vertical clips.",
      },
      {
        area: "release",
        group: "Story",
        image: poster("1254689048"),
        title: "Feature release",
        text: "An announcement clip for launch day.",
        watch: { id: "1254689048", hash: "bccee34458", title: "Lens AI product video" },
      },
      {
        area: "sheet",
        group: "Growth",
        art: "sheet",
        title: "Sales one-pager",
        text: "The page your reps actually send.",
      },
      {
        area: "carousel",
        group: "Growth",
        art: "carousel",
        title: "LinkedIn carousel",
        text: "One blog post, turned into nine slides worth swiping.",
      },
      {
        area: "page",
        group: "Growth",
        art: "page",
        title: "Landing page",
        text: "Your launch page, written, designed and built.",
      },
      {
        area: "app",
        group: "Story",
        art: "app",
        title: "App demo",
        text: "A walkthrough to the first win.",
        watch: { id: "1254683516", hash: "940296efce", title: "Media Scale app demo" },
      },
      {
        area: "story",
        group: "Growth",
        art: "story",
        title: "Customer story",
        text: "Proof, packed into one post.",
      },
      {
        area: "lessons",
        group: "Story",
        image: poster("1254692988"),
        title: "Onboarding series",
        text: "Short lessons people finish.",
        watch: { id: "1254692988", hash: "3817499415", title: "4DX training video for Bridgestone" },
      },
      {
        area: "ads",
        group: "Growth",
        art: "ads",
        title: "Paid ad set",
        text: "One before-and-after idea, cut to every size.",
      },
      {
        area: "deck",
        group: "Brand",
        art: "deck",
        title: "Investor deck",
        text: "Slides and charts that carry the story in the room.",
      },
      {
        area: "kit",
        group: "Brand",
        art: "kit",
        title: "Brand asset drop",
        text: "Logos, icons, templates and email headers, ready to use.",
      },
    ],
  },

  pillars: {
    title: "Brand, story and growth,",
    accent: "under one roof.",
    items: [
      {
        name: "Brand",
        tone: "teal",
        line: "Build the brand",
        list: [
          "Strategy and positioning",
          "Naming and tagline",
          "Logo and visual identity",
          "Messaging and tone of voice",
          "Guidelines and asset library",
          "Pitch deck design",
        ],
      },
      {
        name: "Story",
        tone: "coral",
        line: "Tell it in motion",
        list: [
          "Explainer and fundraising videos",
          "Product and app demos",
          "Training and onboarding series",
          "Brand films and launch videos",
          "Logo stings and motion templates",
          "AI-assisted videos for quick turnarounds",
        ],
      },
      {
        name: "Growth",
        tone: "orange",
        line: "Put it to work",
        list: [
          "Websites and landing pages",
          "Social content and carousels",
          "Paid ad creative",
          "Sales decks and one-pagers",
          "Launch and fundraise campaigns",
          "Monthly content",
        ],
      },
    ],
  },

  // Tabs appear on their own as soon as a second group has items.
  //   Branding: { id: "acme-brand", title: "Acme", kind: "Branding", still: true, image: "/images/…" }
  //   Websites: { id: "acme-site", title: "Acme", kind: "Website", href: "https://…", image: "/images/…" }
  work: {
    title: "Work our clients",
    accent: "launched with.",
    lead: "A few favourites for healthcare, SaaS and consumer brands. Pick one and press play.",
    groups: [
      {
        name: "Videos",
        items: [
          {
            id: "1254682581",
            hash: "57a40395fa",
            title: "Physics for Food",
            kind: "Explainer",
            loop: true,
          },
          {
            id: "1098294723",
            hash: "dc0162c167",
            title: "BillionToOne",
            kind: "Fundraising video",
            image: poster("1098294723"),
          },
          {
            id: "1098292166",
            hash: "e7a6dfbf56",
            title: "Schoox",
            kind: "Explainer",
            image: poster("1098292166"),
          },
          {
            id: "yt-pIvWkiUIWwQ",
            youtube: "pIvWkiUIWwQ",
            title: "Zeil job ads",
            kind: "Product video",
            image: thumb("pIvWkiUIWwQ"),
          },
          {
            id: "yt-QLWfwOo1jSY",
            youtube: "QLWfwOo1jSY",
            title: "SMS MailChimp",
            kind: "Explainer",
            image: thumb("QLWfwOo1jSY"),
          },
          {
            id: "338241178",
            hash: "b1b6d05b90",
            title: "Huawei",
            kind: "Brand video",
            image: "/images/option-2/projects/huawei.jpg",
          },
        ],
      },
      { name: "Branding", items: [] },
      { name: "Websites", items: [] },
    ],
  },

  shift: {
    title: "We started in motion.",
    accent: "Clients asked for the whole brand.",
    from: "A video vendor",
    to: "Your brand partner",
    rows: [
      ["You bring the brand, we animate it", "We shape the positioning, look and voice with you"],
      ["One project, one handover, then silence", "A team that already knows your product, every month"],
      ["Video lives apart from your site, deck and ads", "One system across video, web, social and sales"],
      ["Success is counted in views", "Success is counted in raises, signups and pipeline"],
    ],
  },

  stages: {
    title: "What you need changes as you grow.",
    accent: "So does what we build.",
    items: [
      {
        stage: "Pre-seed to Seed",
        title: "Look fundable before you have traction.",
        list: [
          "Positioning workshop",
          "Logo and starter identity",
          "Pitch deck",
          "Fundraising explainer",
          "One-page website",
        ],
      },
      {
        stage: "Series A to B",
        title: "Turn a product into a brand buyers recognise.",
        list: [
          "Brand refresh and guidelines",
          "Full marketing website",
          "Product and demo video library",
          "Sales deck and enablement kit",
          "Monthly content",
        ],
      },
      {
        stage: "Growth and enterprise",
        title: "Keep a large brand consistent at speed.",
        list: [
          "Brand architecture",
          "Training and onboarding at scale",
          "Campaigns across regions and languages",
          "Motion design system",
          "A dedicated team",
        ],
      },
    ],
  },

  moves: {
    title: "From first call to always-on,",
    accent: "in five moves.",
    items: [
      {
        when: "Day 1",
        title: "Discover",
        text: "A free brand session: your goals, your market and an honest look at what you have.",
      },
      { when: "Week 1", title: "Define", text: "Positioning and messaging, agreed before anyone opens a design file." },
      { when: "Week 2", title: "Design", text: "Identity, scripts, storyboards and style frames for you to react to." },
      { when: "Weeks 3 to 4", title: "Deliver", text: "The first finished pieces: your film, your pages, your deck." },
      { when: "Every month", title: "Drive", text: "A steady plan of new work, shaped by what's performing." },
    ],
  },

  team: {
    title: "No freelancers.",
    accent: "One team that knows your brand by heart.",
    text: "The people you meet on the first call are the people who make the work.",
    roles: [
      { icon: "target", tone: "teal", name: "Brand strategist" },
      { icon: "bulb", tone: "orange", name: "Creative director" },
      { icon: "spark", tone: "coral", name: "Identity designers" },
      { icon: "lines", tone: "teal", name: "Copywriters" },
      { icon: "motion", tone: "orange", name: "Animators" },
      { icon: "screen", tone: "coral", name: "Web developers" },
      { icon: "clock", tone: "teal", name: "Producer" },
      { icon: "megaphone", tone: "orange", name: "Voice and sound" },
    ],
    stats: [
      { value: "2016", label: "when we started" },
      { value: "30+", label: "in-house creatives" },
      { value: "1,000+", label: "businesses partnered with" },
      { value: "$850M+", label: "raised by our clients" },
    ],
  },

  faq: {
    title: "Brand partner",
    accent: "questions.",
    items: [
      {
        q: "Do you still make explainer videos on their own?",
        a: "Yes. Explainers are where we started and still a big part of what we do. You can begin with one video and add branding, web or content later.",
      },
      {
        q: "We already have a brand. Can you work with it?",
        a: "Yes. We start from your guidelines, colours, type and past work, then extend them into video, web, social and sales material. If something is holding the brand back, we'll tell you and suggest a fix.",
      },
      {
        q: "Can we mix videos, design and web work?",
        a: "Yes, that's the point of having one team. A launch can include the film, landing page, ads and deck, all planned together and built from the same visual system.",
      },
      {
        q: "How fast will we see the first work?",
        a: "Positioning and first designs usually come in the first two weeks. A custom video, designed and animated from scratch, usually takes 3 to 4 weeks. Tell us your launch date and we'll plan backwards from it.",
      },
      {
        q: "Who owns the finished work?",
        a: "You do. Use it anywhere: your website, ads, social channels, sales decks and inside your product.",
      },
    ],
  },

  contact: {
    title: "Let's build the brand",
    accent: "your product deserves.",
    text: "Tell us where your brand is today and what's coming up. We'll reply within one business day with ideas for what to build first.",
    brief: "What does your company do, and what do you need next?",
    service: "Brand partnership",
  },
};

export default brandPartner;
