import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import landing from "./Landing.module.css";
import s from "./BrandPartner.module.css";

/** Video vendor against brand partner, line by line. */
export default function BrandShift({ title, accent, from, to, rows }) {
  return (
    <section className={cx(ui.band, landing.raised)} aria-labelledby="shift-title">
      <div className={ui.wrap}>
        <h2 id="shift-title" className={landing.heading} data-reveal>
          {title}{" "}
          <Accent tone="orange" block>
            {accent}
          </Accent>
        </h2>
        <div className={s.shift} data-reveal>
          <div className={s.was}>
            <h3>{from}</h3>
            <ul>
              {rows.map(([was]) => (
                <li key={was}>{was}</li>
              ))}
            </ul>
          </div>
          <div className={s.now}>
            <h3>{to}</h3>
            <ul>
              {rows.map(([, now]) => (
                <li key={now}>{now}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
