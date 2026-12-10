import Image from "next/image";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import { CLUTCH_BADGES, TESTIMONIALS } from "@/data/home";
import s from "./Reviews.module.css";

const STAR = "M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7z";

/** Pass `clutchHref` to add a "Read all reviews" button under the quotes. */
export default function Reviews({ clutchHref }) {
  return (
    <section id="reviews" className={cx(ui.band, ui.light, s.section)}>
      <div className={cx(ui.wrap, s.grid)}>
        <div className={s.side}>
          <h2 data-reveal>
            Rated 5.0 <Accent tone="red">on Clutch.</Accent>
          </h2>
          <div className={s.stars} role="img" aria-label="5 out of 5 stars" data-reveal-stars>
            {Array.from({ length: 5 }, (_, i) => (
              <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
                <path d={STAR} fill="#F99E1C" />
              </svg>
            ))}
          </div>
          <div className={s.badges}>
            {CLUTCH_BADGES.map(({ alt, src, width, height }) => (
              <Image key={src} src={src} alt={alt} width={Math.round((92 * width) / height)} height={92} data-reveal />
            ))}
          </div>
        </div>

        <div>
          {TESTIMONIALS.map(({ quote, author }) => (
            <figure key={author} className={s.quote} data-reveal>
              <blockquote>
                <Accent>“{quote}”</Accent>
              </blockquote>
              <figcaption>{author}</figcaption>
            </figure>
          ))}
          {clutchHref && (
            <Button href={clutchHref} className={s.more} target="_blank" rel="noopener">
              Read all reviews on Clutch
            </Button>
          )}
        </div>
      </div>
    </section>
  );
}
