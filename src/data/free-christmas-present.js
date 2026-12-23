// Content of /free-christmas-present, the short version of the free Christmas video
// campaign: visitors only give their company name, name and email.
import { DELIVERY_MINUTES } from "./christmas-gift";

/** The video in four colors. The names in `colors` are used by lib/christmas-gift/present-engine.js. */
export const PRESENTS = [
  {
    id: "classic-red",
    name: "Classic Red",
    colors: {
      night: "#24483A",
      red: "#F8513D",
      redD: "#D93A2B",
      cream: "#F8F4E2",
      bg: "#E8DACB",
      bg2: "#D9C4AF",
      yel: "#F9CB55",
      yelD: "#E5A934",
      org: "#EFA23A",
      orgD: "#D4842A",
      grn: "#84A65C",
      dgr: "#3F8A4B",
      pine: "#2F6B40",
      sage: "#C9CBA6",
      sky: "#A8DDEE",
      mar: "#7D362F",
    },
  },
  {
    id: "winter-blue",
    name: "Winter Blue",
    colors: {
      night: "#0F2440",
      red: "#3B7DBF",
      redD: "#1D5596",
      cream: "#F6FAFC",
      bg: "#DCE8F0",
      bg2: "#C2D4E0",
      yel: "#F8DC8C",
      yelD: "#DDB85A",
      org: "#9CC3DF",
      orgD: "#6F9DC0",
      grn: "#7DB3AE",
      dgr: "#35798A",
      pine: "#1B4673",
      sage: "#C6D8DC",
      sky: "#BFE4F3",
      mar: "#1C3154",
    },
  },
  {
    id: "rose-berry",
    name: "Rose & Berry",
    colors: {
      night: "#3A1428",
      red: "#DB6A84",
      redD: "#A62F55",
      cream: "#FCF4EF",
      bg: "#F5DFDA",
      bg2: "#E5C5BE",
      yel: "#F8D3A8",
      yelD: "#DFAA78",
      org: "#EDA68F",
      orgD: "#CC7F69",
      grn: "#A8B993",
      dgr: "#6F8E6C",
      pine: "#7C2848",
      sage: "#DED7C0",
      sky: "#F3C6D2",
      mar: "#5C1F35",
    },
  },
  {
    id: "emerald-gold",
    name: "Emerald & Gold",
    colors: {
      night: "#0C211D",
      red: "#23785C",
      redD: "#14573F",
      cream: "#FBF6E8",
      bg: "#ECE1CA",
      bg2: "#D6C5A2",
      yel: "#EBC873",
      yelD: "#C99F42",
      org: "#D9A748",
      orgD: "#B28030",
      grn: "#C9A24A",
      dgr: "#A87C2C",
      pine: "#12403A",
      sage: "#D5CFAE",
      sky: "#A9D3BF",
      mar: "#3B2A1A",
    },
  },
];

const freeChristmasPresent = {
  path: "/free-christmas-present",
  seo: {
    title: "Free Christmas Present | A Christmas Video for Your Company",
    description: `Add your company name, pick your colors, and get your free Christmas video by email within ${DELIVERY_MINUTES} minutes. From the team at Creative Triplet.`,
  },
  hero: {
    tag: "A Christmas present from Creative Triplet",
    title: "A free Christmas video",
    accent: "with your name on it.",
    lead: `Add your company name and pick your colors. Press play to see it, then find it in your inbox within ${DELIVERY_MINUTES} minutes.`,
  },
};

export default freeChristmasPresent;
