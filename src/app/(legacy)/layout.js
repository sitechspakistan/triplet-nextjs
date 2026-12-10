// Root layout for the pages that have not been redesigned yet. Their content
// still relies on Bootstrap, the legacy stylesheet and Font Awesome, but they
// share the new site header and footer (which only need the design tokens).
// Move a page into (redesign) once it has its new design; when this group is
// empty, delete it along with src/components/legacy and src/styles.
import Script from "next/script";
import "@/styles/bootstrap.min.css";
import "@/styles/custom.css";
import "../tokens.css";
import { fontVariables } from "@/lib/fonts";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
// Chatbot switched off for now; uncomment this and <ChatBot /> below to bring it back.
// import ChatBot from "@/components/site/ChatBot";
import FloatingActions from "@/components/site/FloatingActions";
import ScrollToTop from "@/components/legacy/ScrollToTop";

export const metadata = {
  title: "Backed by Top VCs. Loved by Founders. Built by Us.",
  description:
    "Creative Triplet is the #1 animated explainer video production company that makes your message unforgettable with videos that drive action",
  alternates: { canonical: "https://creativetriplet.com/" },
  icons: { icon: "/favicon.ico" },
};

export default function LegacyLayout({ children }) {
  return (
    <html lang="en" className={fontVariables}>
      <head>
        <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Be+Vietnam+Pro:ital,wght@0,300;0,400;0,500;0,600;0,700;0,800;1,400&display=swap"
        />
      </head>
      <body>
        <SiteHeader />
        {/* Content starts below the fixed site header. */}
        <main style={{ paddingTop: "var(--header-h)" }}>{children}</main>
        <SiteFooter />
        <FloatingActions />
        {/* <ChatBot /> */}
        <ScrollToTop />

        <Script src="https://player.vimeo.com/api/player.js" strategy="afterInteractive" />
        <Script src="/assets/js/bootstrap.bundle.min.js" strategy="afterInteractive" />
      </body>
    </html>
  );
}
