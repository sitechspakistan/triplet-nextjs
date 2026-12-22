import b from "@/components/booking/Booking.module.css";
import CalEmbed from "@/components/booking/CalEmbed";
import ScrollStage from "@/components/home/ScrollStage";
import Portfolio from "@/components/pricing/Portfolio";
import ChristmasGift from "@/components/christmas-gift/ChristmasGift";
import s from "@/components/christmas-gift/ChristmasGift.module.css";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { PORTFOLIO } from "@/data/pricing";
import page from "@/data/christmas-gift";
import { cx } from "@/lib/cx";
import { NO_INDEX, pageMetadata } from "@/lib/seo";
import { storageReady } from "@/lib/video-storage";

// Campaign page: left out of the site navigation, sitemap.xml and search results.
export const metadata = { ...pageMetadata({ ...page.seo, path: page.path }), robots: NO_INDEX };

export default function ChristmasGiftPage() {
  const { tag, title, accent, lead } = page.hero;
  const { booking } = page;
  return (
    <ScrollStage>
      <section className={s.hero} aria-labelledby="hero-title">
        <div className={ui.wrap}>
          <div className={s.intro}>
            <p className={ui.tag}>{tag}</p>
            <h1 id="hero-title">
              {title} <Accent tone="orange">{accent}</Accent>
            </h1>
            <p className={cx(ui.lead, s.lead)}>{lead}</p>
          </div>
          <ChristmasGift storage={storageReady()} />
        </div>
      </section>
      <Portfolio {...PORTFOLIO} />
      <section id="book" className={cx(ui.band, s.booking)} aria-labelledby="booking-title">
        <div className={ui.wrap}>
          <header className={b.head}>
            <h2 id="booking-title">
              {booking.title} <Accent tone="orange">{booking.accent}</Accent>
            </h2>
            <p className={ui.lead}>{booking.text}</p>
          </header>
          <CalEmbed link={booking.link} />
        </div>
      </section>
    </ScrollStage>
  );
}
