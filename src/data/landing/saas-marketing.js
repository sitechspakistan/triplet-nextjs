// SaaS marketing landing page (/saas-marketing-videos). Not linked from the
// menu and not in sitemap.xml. Keep prices off this page.

const youtube = (id, title, kind, image = id) => ({
  id: `yt-${id}`,
  youtube: id,
  title,
  kind,
  image: `/images/work/youtube/${image}.jpg`,
});

const saasMarketing = {
  path: "/saas-marketing-videos",
  name: "SaaS marketing videos",
  seo: {
    title: "SaaS Marketing Video Production | Creative Triplet",
    description:
      "Explainers, launch videos, product demos, ads and onboarding videos for SaaS marketing teams, from one in-house studio that learns your product.",
  },

  hero: {
    tag: "Video for SaaS marketing teams",
    title: "Every feature you ship",
    accent: "deserves a video.",
    lead: "Explainers, launch videos, demos, ads and onboarding, from one in-house team that learns your product and keeps your brand consistent.",
    secondary: { href: "#work", label: "See the work" },
    video: { id: "1255640393", hash: "4c4ad54bed", title: "SaaS showreel by Creative Triplet" },
  },

  // The first video is shown large. `title` and `kind` are used in the player
  // and by screen readers.
  work: {
    title: "Software is hard to show.",
    accent: "We make it easy.",
    lead: "Product videos, explainers and promos we've made for SaaS and AI companies. Pick one and press play.",
    videos: [
      youtube("OF7i0mWq_YU", "Azoma", "Explainer", "OF7i0mWq_YU-2"),
      youtube("LDTuwR7oIbI", "Zeil", "Product video"),
      youtube("3RUKnSGWtsw", "Cast Magic", "Explainer"),
      youtube("QLWfwOo1jSY", "SMS MailChimp", "Explainer"),
      youtube("T_GyUvOmwEM", "Lens AI", "Promo video"),
      youtube("hbuWVTVHYgM", "Marnix AI", "Explainer"),
    ],
  },

  // A four-week launch drawn as a schedule: `start` is the week a video goes
  // live and `weeks` how long it runs.
  launch: {
    title: "One feature launch,",
    accent: "a month of video.",
    lead: "One script and one set of designs can feed every channel. Here's how a launch can play out.",
    weeks: ["Tease", "Launch", "Convert", "Adopt"],
    items: [
      { name: "Teaser", where: "LinkedIn and email", start: 1, weeks: 1, tone: "orange" },
      { name: "Launch explainer", where: "Homepage and Product Hunt", start: 2, weeks: 3, tone: "coral" },
      { name: "Short cutdowns", where: "Social channels", start: 2, weeks: 2, tone: "orange" },
      { name: "Product demo", where: "Sales calls and feature page", start: 3, weeks: 2, tone: "teal" },
      { name: "Ad versions", where: "Paid social and retargeting", start: 3, weeks: 2, tone: "orange" },
      { name: "Onboarding video", where: "In-app and welcome emails", start: 4, weeks: 1, tone: "teal" },
    ],
    note: "An example, not a fixed package. We shape the schedule around your roadmap.",
  },

  study: {
    title: "One platform.",
    accent: "Three videos, three jobs.",
    text: "Schoox runs enterprise learning for learners, managers and admins. That's too much for one video, so we gave each story its own film and kept one consistent brand across them.",
    films: [
      {
        name: "Engagement",
        text: "Shows what learning feels like for the people doing it.",
        image: "/images/work/schoox/engagement.jpg",
      },
      {
        name: "Sigma",
        text: "Introduces a redesigned product and shows what stays familiar.",
        image: "/images/work/schoox/sigma.jpg",
      },
      {
        name: "Platform overview",
        text: "Follows one course from creation to reporting.",
        image: "/images/work/schoox/platform.jpg",
      },
    ],
    cta: { href: "/work/schoox-saas-explainer-videos", label: "Read the case study" },
  },

  steps: {
    title: "You run the launch.",
    accent: "We make the videos.",
    items: [
      {
        title: "Show us the product",
        text: "Give us a walkthrough, the launch date and the audience. A screen recording and a short call are enough to start.",
      },
      {
        title: "Approve the story",
        text: "You sign off the script, the storyboard and the design, so there are no surprises in the final video.",
      },
      {
        title: "Launch on every channel",
        text: "You get the main video plus the versions you need for your site, social, ads and product.",
      },
    ],
  },

  faq: {
    title: "SaaS video",
    accent: "questions.",
    items: [
      {
        q: "How fast can you deliver?",
        a: "Custom videos, designed and animated from scratch, usually take 3 to 4 weeks. Shorter AI-assisted videos up to 60 seconds are ready within 5 business days, and often sooner. Tell us your launch date and we'll recommend the right route.",
      },
      {
        q: "Our interface is still changing. Can we start?",
        a: "Yes. A stable user problem and workflow are enough for the script and storyboard. We mark the unfinished screens, agree what can be simplified and confirm the final interface with you before we animate.",
      },
      {
        q: "Will the videos match our brand?",
        a: "Yes. We work from your brand guidelines, colours, type and product screens, and reuse the same visual kit in every video. A launch video and an onboarding clip should clearly come from the same product.",
      },
      {
        q: "Do you use AI to make the videos?",
        a: "You choose. For AI-assisted videos, AI speeds up the groundwork, and our in-house creative team directs and approves every video. Custom videos are designed and animated from scratch by the same team.",
      },
      {
        q: "Who owns the finished videos?",
        a: "You do. Use them anywhere: your website, ads, social channels, sales decks and inside your product.",
      },
    ],
  },

  contact: {
    title: "What are you",
    accent: "launching next?",
    text: "Tell us about your product and your launch date. We'll reply within one business day with ideas for the videos you need.",
    brief: "What does your product do, and what are you launching?",
    service: "SaaS marketing videos",
  },
};

export default saasMarketing;
