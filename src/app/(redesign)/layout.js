// Root layout for redesigned pages. It is a separate root layout from
// (legacy), so Next.js does a full page load between the two and the old
// Bootstrap styles can never leak into the new design.
import { fontVariables } from "@/lib/fonts";
import SiteHeader from "@/components/site/SiteHeader";
import SiteFooter from "@/components/site/SiteFooter";
// Chatbot switched off for now; uncomment this and <ChatBot /> below to bring it back.
// import ChatBot from "@/components/site/ChatBot";
import FloatingActions from "@/components/site/FloatingActions";
import "../tokens.css";
import "../globals.css";

export const metadata = {
  metadataBase: new URL("https://creativetriplet.com"),
  title: "Backed by Top VCs. Loved by Founders. Built by Us.",
  description:
    "Creative Triplet is the #1 animated explainer video production company that makes your message unforgettable with videos that drive action",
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
      </body>
    </html>
  );
}
