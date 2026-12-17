import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import { TESTIMONIALS } from "@/data/home";
import ClutchRating from "./ClutchRating";
import s from "./Reviews.module.css";

/** Pass `clutchHref` to add a "Read all reviews" button under the quotes. */
export default function Reviews({ clutchHref }) {
  return (
    <section id="reviews" className={cx(ui.band, ui.light, s.section)}>
      <div className={cx(ui.wrap, s.grid)}>
        <ClutchRating className={s.side} />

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
