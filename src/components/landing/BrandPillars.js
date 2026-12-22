import { TONES } from "@/components/service/Icon";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import landing from "./Landing.module.css";
import s from "./BrandPartner.module.css";

const RINGS = [54, 38, 22];

/** What we do, in three cards. Together their marks make one C: each card lights up its own stroke. */
export default function BrandPillars({ title, accent, items }) {
  return (
    <section className={ui.band} aria-labelledby="pillars-title">
      <div className={ui.wrap}>
        <h2 id="pillars-title" className={landing.heading} data-reveal>
          {title}{" "}
          <Accent tone="orange" block>
            {accent}
          </Accent>
        </h2>
        <ul className={s.pillars}>
          {items.map(({ name, tone, line, list }, i) => (
            <li key={name} style={{ "--tone": TONES[tone] }} data-reveal>
              <svg className={s.mark} viewBox="0 0 120 120" aria-hidden="true">
                {RINGS.map((r, ring) => (
                  <circle
                    key={r}
                    cx="60"
                    cy="60"
                    r={r}
                    pathLength="100"
                    className={cx(s.ring, ring === i && s.ringOn)}
                    transform="rotate(45 60 60)"
                  />
                ))}
              </svg>
              <h3>{name}</h3>
              <p>{line}</p>
              <ul>
                {list.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
