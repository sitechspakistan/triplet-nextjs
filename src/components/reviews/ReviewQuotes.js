import Accent from "@/components/ui/Accent";
import { TONES } from "@/components/service/Icon";
import ui from "@/components/ui/ui.module.css";
import { STAR } from "./star";
import s from "./Reviews.module.css";

/** Featured client quotes as cards, each with a brand colour. */
export default function ReviewQuotes({ title, accent, items }) {
  return (
    <section className={ui.band} aria-labelledby="quotes-title">
      <div className={ui.wrap}>
        <h2 id="quotes-title" data-reveal>
          {title} <Accent tone="orange">{accent}</Accent>
        </h2>
        <ul className={s.quotes}>
          {items.map(({ quote, author, tone }) => (
            <li key={author} style={{ "--tone": TONES[tone] }} data-reveal>
              <figure>
                <div className={s.cardStars} role="img" aria-label="5 out of 5 stars">
                  {Array.from({ length: 5 }, (_, i) => (
                    <svg key={i} viewBox="0 0 24 24" aria-hidden="true">
                      <path d={STAR} />
                    </svg>
                  ))}
                </div>
                <blockquote>“{quote}”</blockquote>
                <figcaption>
                  {author}
                  <span>Verified on Clutch</span>
                </figcaption>
              </figure>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
