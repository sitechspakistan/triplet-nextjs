import b from "@/components/booking/Booking.module.css";
import CalEmbed from "@/components/booking/CalEmbed";
import ScrollStage from "@/components/home/ScrollStage";
import Portfolio from "@/components/pricing/Portfolio";
import GiftHero from "@/components/christmas-gift/GiftHero";
import s from "@/components/christmas-gift/ChristmasGift.module.css";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { PORTFOLIO } from "@/data/pricing";
import page from "@/data/christmas-gift";
import { cx } from "@/lib/cx";
import { NO_INDEX, pageMetadata } from "@/lib/seo";

// Campaign page: left out of the site navigation, sitemap.xml and search results.
export const metadata = { ...pageMetadata({ ...page.seo, path: page.path }), robots: NO_INDEX };

export default function ChristmasGiftPage() {
  const { booking } = page;
  return (
    <ScrollStage>
      <GiftHero bookHref="#book" />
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
