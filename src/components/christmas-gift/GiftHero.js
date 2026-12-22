import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import page from "@/data/christmas-gift";
import { cx } from "@/lib/cx";
import { storageReady } from "@/lib/video-storage";
import ChristmasGift from "./ChristmasGift";
import s from "./ChristmasGift.module.css";

/**
 * Heading and video tool, shared by the free Christmas video pages. The text defaults to
 * the one of /christmas-gift, and `Tool` to its form.
 * `tag` is the small line above the heading; `bookHref` is where "Book a free call" goes after a video is sent.
 */
export default function GiftHero({
  tag = page.hero.tag,
  title = page.hero.title,
  accent = page.hero.accent,
  lead = page.hero.lead,
  Tool = ChristmasGift,
  bookHref,
}) {
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={ui.wrap}>
        <div className={s.intro}>
          <p className={ui.tag}>{tag}</p>
          <h1 id="hero-title">
            {title} <Accent tone="orange">{accent}</Accent>
          </h1>
          <p className={cx(ui.lead, s.lead)}>{lead}</p>
        </div>
        <Tool storage={storageReady()} bookHref={bookHref} />
      </div>
    </section>
  );
}
