// Content of /christmas-gift, the free Christmas video campaign.

/**
 * Promised delivery time, on the page and in the thank-you email. n8n waits 4 minutes
 * before sending the video (the "Christmas Gift leads" workflow), so change both together.
 */
export const DELIVERY_MINUTES = 5;

/** Set after a visitor sends their video; holds the time it was sent. One video each. */
export const LIMIT_COOKIE = "christmas_gift";

/** For components/campaign/useDelivery.js. `id` is the API route and the storage folder. */
export const CAMPAIGN = {
  id: "christmas-gift",
  cookie: LIMIT_COOKIE,
  event: "christmas_gift_lead",
  file: "christmas-video",
};

export const LIMITS = { name: 80, company: 40, website: 60, brief: 160 };

// The four videos. `theme` recolours the night scene; `text` replaces the fixed
// greetings in lib/christmas-gift/engine.js (| = new line, *stars* = accent).
// `ideas` are the suggested messages: two or three short sentences, 160
// characters at most, so each one gets its own scene.
export const TEMPLATES = [
  {
    id: "greetings",
    name: "Season's greetings",
    look: "Violet night",
    theme: { hue: 0, sat: 1 },
    text: {},
    ideas: [
      "What a year it has been. Thank you for being part of it. Have a very merry Christmas.",
      "The laptops are closing. The lights are on. See you in the new year.",
    ],
  },
  {
    id: "clients",
    name: "Thank you, clients",
    look: "Arctic blue",
    theme: { hue: -38, sat: 1.1 },
    text: {
      opening: { small: "To our clients…" },
      hero: { small: "With thanks from" },
      wish: { headline: "Thank you|for a|*great year.*" },
      end: { message: "Thank you for trusting us this year.|Visit us any time at" },
    },
    ideas: [
      "You trusted us with your big ideas. We loved every one of them. Here's to the next.",
      "Great work needs great clients. Thank you for being ours. Enjoy the break.",
    ],
  },
  {
    id: "team",
    name: "From our team",
    look: "Evergreen",
    theme: { hue: -88, sat: 0.8 },
    text: {
      opening: { small: "From our team…" },
      hero: { small: "A big hello from" },
      wish: { headline: "From our|team to|*yours.*" },
      end: { sub: "from all of us at {company}" },
    },
    ideas: [
      "We built a lot this year. We laughed a lot too. Merry Christmas from all of us.",
      "Small team, big year. Thank you for cheering us on. Rest well and eat plenty.",
    ],
  },
  {
    id: "new-year",
    name: "Happy new year",
    look: "Winter berry",
    theme: { hue: 58, sat: 0.85 },
    text: {
      opening: { small: "As the year ends…" },
      wish: { headline: "Say|hello to|*2027.*", sub: "Make it|a big *one.*" },
      end: { headline: "Happy|New Year", message: "Here’s to what we make next.|Visit us any time at" },
    },
    ideas: [
      "New year, new plans. We have big things coming. Come and build them with us.",
      "Thank you for a brilliant year. The next one starts now. Let's make it count.",
    ],
  },
];

const christmasGift = {
  path: "/christmas-gift",
  name: "Christmas Gift",
  seo: {
    title: "Christmas Gift | A Free Christmas Video for Your Brand",
    description: `Pick a Christmas video, add your logo and message, and get it by email within ${DELIVERY_MINUTES} minutes. Free, from the team at Creative Triplet.`,
  },
  hero: {
    tag: "A Christmas gift from Creative Triplet",
    title: "A free Christmas video",
    accent: "for your brand.",
    lead: `Pick a style, add your logo and a few words. Watch it come together live, then find it in your inbox within ${DELIVERY_MINUTES} minutes.`,
  },
  booking: {
    title: "Want a video",
    accent: "made just for you?",
    text: "The Christmas card is on us. When you're ready for an explainer, a launch film or a product demo with your own story and characters, pick a time and let's talk it through.",
    link: "creativetriplet/30min",
  },
};

export default christmasGift;
