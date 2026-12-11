// With two root layouts there is no shared layout for unmatched URLs, so the
// 404 page renders its own <html>. Enabled by experimental.globalNotFound.
import { fontVariables } from "@/lib/fonts";
import Button from "@/components/ui/Button";
import Analytics from "@/components/site/Analytics";
import SiteHeader from "@/components/site/SiteHeader";
// Chatbot switched off for now; uncomment this and <ChatBot /> below to bring it back.
// import ChatBot from "@/components/site/ChatBot";
import FloatingActions from "@/components/site/FloatingActions";
import "./tokens.css";
import "./globals.css";
import s from "./not-found.module.css";

export const metadata = {
  title: "404 Page Not Found",
  robots: { index: false },
};

export default function GlobalNotFound() {
  return (
    <html lang="en" className={fontVariables}>
      <body>
        <SiteHeader />
        <main className={s.page}>
          <p className={s.code}>404</p>
          <h1>This scene didn&apos;t make the final cut.</h1>
          <p className={s.text}>The page may have been removed, renamed or is temporarily unavailable.</p>
          <Button href="/" variant="hot">
            Back to the homepage
          </Button>
        </main>
        <FloatingActions />
        {/* <ChatBot /> */}
        <Analytics />
      </body>
    </html>
  );
}
