import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import landing from "./Landing.module.css";
import s from "./BrandPartner.module.css";

/** The process as a dated line, from the first call to the monthly plan. */
export default function BrandMoves({ title, accent, items }) {
  return (
    <section className={cx(ui.band, ui.light)} aria-labelledby="moves-title">
      <div className={ui.wrap}>
        <h2 id="moves-title" className={landing.heading} data-reveal>
          {title}{" "}
          <Accent tone="red" block>
            {accent}
          </Accent>
        </h2>
        <ol className={s.moves}>
          {items.map(({ when, title: name, text }) => (
            <li key={name} data-reveal>
              <p className={s.when}>{when}</p>
              <div>
                <h3>{name}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
