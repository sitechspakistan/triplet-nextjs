import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./Landing.module.css";

/** How we work together, in three steps on a light band. */
export default function LandingSteps({ title, accent, items }) {
  return (
    <section className={cx(ui.band, ui.light)} aria-labelledby="steps-title">
      <div className={ui.wrap}>
        <h2 id="steps-title" className={s.heading} data-reveal>
          {title}{" "}
          <Accent tone="red" block>
            {accent}
          </Accent>
        </h2>
        <ol className={s.steps}>
          {items.map(({ title: name, text }, i) => (
            <li key={name} data-reveal>
              <span className={s.stepNumber} aria-hidden="true">
                {i + 1}
              </span>
              <h3>{name}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
