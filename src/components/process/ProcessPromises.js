import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./Process.module.css";

/** Light band of the three things every project gets. */
export default function ProcessPromises({ items }) {
  return (
    <section className={cx(ui.band, ui.light, s.promisesBand)} aria-labelledby="promises-title">
      <div className={ui.wrap}>
        <h2 id="promises-title" className={s.promisesTitle} data-reveal>
          Stress-free from <Accent>idea to final frame.</Accent>
        </h2>
        <ul className={s.promises}>
          {items.map(({ value, unit, label }) => (
            <li key={label} data-reveal>
              <strong>
                {value} <span>{unit}</span>
              </strong>
              <p>{label}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
