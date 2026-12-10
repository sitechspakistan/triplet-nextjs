import { SERVICE_LINKS, STUDIO } from "@/data/services/shared";

// Site-wide navigation, shared by the header and footer on every page.

export const MAIN_NAV = [
  { label: "Home", href: "/" },
  {
    label: "Services",
    href: "/services",
    children: SERVICE_LINKS.map(({ label, href, image, text, tone }) => ({ label, href, image, text, tone })),
  },
  { label: "Work", href: "/work" },
  { label: "Process", href: "/process" },
  { label: "About us", href: "/about-us" },
  { label: "Reviews", href: "/reviews" },
];

export const FOOTER_NAV = [
  { title: "Services", links: MAIN_NAV[1].children },
  {
    title: "Company",
    links: [
      { label: "Work", href: "/work" },
      { label: "Process", href: "/process" },
      { label: "About us", href: "/about-us" },
      { label: "Reviews", href: "/reviews" },
      { label: "Book a meeting", href: "/book-a-meeting" },
    ],
  },
  { title: "Follow", links: STUDIO.social, external: true },
];
