// Content of /new-year, the free New Year video campaign, and its tool at /new-year/create.
import { DELIVERY_MINUTES } from "./christmas-gift";

// The same n8n workflow sends both campaigns' videos, so they share its waiting time.
export { DELIVERY_MINUTES };

/** For components/campaign/useDelivery.js. `id` is the API route and the storage folder. */
export const CAMPAIGN = {
  id: "new-year",
  cookie: "new_year_video", // set after a visitor sends their video: one each
  event: "new_year_lead",
  file: "happy-new-year-2027",
};

export const NAME_LIMIT = 80;

/**
 * The video in four looks. Files are in public/new-year: `{id}.mp4` (12 seconds, 60 frames
 * a second, no logo), `{id}.jpg` (its last scene, no logo) and `{id}-sample.mp4` (small, with
 * our logo, for /new-year). `colors` are the ones used in the video; the visitor's logo is
 * matched to them in lib/new-year/logo.js. `deep` is a dark
 * shade for icons, `edges` the colors at the top and bottom of the last scene, and
 * `{id}-thumb.jpg` the picture on the theme cards.
 */
export const LOOKS = [
  {
    id: "festive-navy",
    name: "Festive Navy",
    text: "Deep blue sky, bright teal and coral.",
    colors: { bg: "#1c1a55", main: "#00b5bc", accent: "#f15b42", highlight: "#f99e1c" },
    deep: "#0c0b33",
    edges: ["#16174f", "#0b0d35"],
  },
  {
    id: "midnight-gold",
    name: "Midnight Gold",
    text: "Black-tie gold with a touch of berry.",
    colors: { bg: "#11152f", main: "#e2b04a", accent: "#b32d56", highlight: "#ffc93f" },
    deep: "#070812",
    edges: ["#0c122c", "#050613"],
  },
  {
    id: "coral-sunrise",
    name: "Coral Sunrise",
    text: "Warm, loud and hard to scroll past.",
    colors: { bg: "#d8463f", main: "#0f8f8c", accent: "#7b3a94", highlight: "#ffc445" },
    deep: "#4a1220",
    edges: ["#d3433b", "#d2352e"],
  },
  {
    id: "emerald-party",
    name: "Emerald Party",
    text: "Rich green with playful pink.",
    colors: { bg: "#075c4b", main: "#ff5f93", accent: "#7a4fd6", highlight: "#ffc928" },
    deep: "#043328",
    edges: ["#025948", "#024537"],
  },
];

/** How the logo's colors fit in with the video. */
export const BLENDS = [
  { id: "blend", name: "Blend", text: "Your colors, kept readable" },
  { id: "match", name: "Match theme", text: "Uses the video's colors" },
  { id: "white", name: "All white", text: "Clean and simple" },
  { id: "original", name: "Original", text: "No color change" },
];

const newYear = {
  path: "/new-year",
  createPath: "/new-year/create",
  seo: {
    title: "Free New Year Video With Your Logo | Creative Triplet",
    description: `Add your logo to an animated New Year video and get it by email within ${DELIVERY_MINUTES} minutes. Free, with music, ready to post or send. From the team at Creative Triplet.`,
  },
  hero: {
    tag: "A New Year gift from Creative Triplet",
    title: "Say Happy New Year",
    accent: "with your logo on it.",
    lead: "Pick a look, add your logo and get a free 12-second animated video with music. Ready for LinkedIn, Instagram, WhatsApp or your client emails.",
    note: `In your inbox within ${DELIVERY_MINUTES} minutes`,
  },
  looks: {
    title: "One celebration,",
    accent: "four looks.",
    lead: "Same story, different mood. Play one with the sound on, then make it yours.",
  },
  steps: {
    title: "Three steps,",
    accent: "then it's yours to share.",
    items: [
      {
        title: "Pick a look",
        text: "Choose one of four color looks. Once you add a logo, we point out the one that suits it best.",
      },
      {
        title: "Add your logo",
        text: "Drop in a PNG, SVG or JPG. A plain background is removed and the colors are adjusted so your logo stays easy to read.",
      },
      {
        title: "Get it by email",
        text: `Tell us where to send it, and your video arrives within ${DELIVERY_MINUTES} minutes. Then post it, or send it to clients and your team.`,
      },
    ],
  },
  faq: {
    title: "Before you",
    accent: "press create.",
    items: [
      {
        q: "Is it really free?",
        a: "Yes, there's nothing to pay. It's our New Year greeting to you, one video per visitor.",
      },
      {
        q: "When do I get my video?",
        a: `Within ${DELIVERY_MINUTES} minutes, at the email address you give us. If you can't find it, check your spam folder.`,
      },
      {
        q: "What do I get?",
        a: "A 12-second vertical video (1080 × 1920) with music, as an MP4.",
      },
      {
        q: "Which browser should I use?",
        a: "An up-to-date Chrome, Edge or Safari, on a computer or a recent phone. Keep the page open while your video is being made.",
      },
    ],
  },
  booking: {
    title: "Want a video",
    accent: "made just for you?",
    text: "This one's on us. When you're ready for an explainer, a launch film or a product demo with your own story and characters, pick a time and let's talk it through.",
    link: "creativetriplet/30min",
  },
  create: {
    seo: {
      title: "Create Your New Year Video | Creative Triplet",
      description: `Pick a color theme, add your logo and get your free New Year video by email within ${DELIVERY_MINUTES} minutes.`,
    },
    title: "Your logo in the New\u00a0Year video",
    lead: `Pick a color theme and add your logo. The logo takes on the look of the video, and we'll email you the result with music within ${DELIVERY_MINUTES} minutes.`,
  },
};

export default newYear;
