// Root layout for redesigned pages. It is a separate root layout from
// (legacy), so Next.js does a full page load between the two and the old
// Bootstrap styles can never leak into the new design.
import { fontVariables } from "@/lib/fonts";
import Analytics from "@/components/site/Analytics";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
// Chatbot switched off for now; uncomment this and <ChatBot /> below to bring it back.
// import ChatBot from "@/components/site/ChatBot";
import FloatingActions from "@/components/site/FloatingActions";
import { SITE_URL } from "@/data/services/shared";
import "../tokens.css";
import "../globals.css";

// Defaults only; each page sets its own title and description with pageMetadata().
export const metadata = {
  metadataBase: new URL(SITE_URL),
  title: "Creative Triplet | Animated Explainer Video Company",
  icons: { icon: "/favicon.ico" },
};

export const viewport = {
  themeColor: "#0b0b0b",
};

export default function RedesignLayout({ children }) {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <FloatingActions />
        {/* <ChatBot /> */}
        <Analytics />
      </body>
    </html>
  );
}
