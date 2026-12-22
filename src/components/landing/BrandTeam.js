import Icon from "@/components/service/Icon";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import landing from "./Landing.module.css";
import s from "./BrandPartner.module.css";

/** Who works on the brand, with the studio's numbers underneath. */
export default function BrandTeam({ title, accent, text, roles, stats }) {
  return (
    <section className={cx(ui.band, landing.raised)} aria-labelledby="team-title">
      <div className={ui.wrap}>
        <div className={s.team}>
          <div data-reveal>
            <h2 id="team-title">
              {title}{" "}
              <Accent tone="orange" block>
                {accent}
              </Accent>
            </h2>
            <p className={cx(ui.lead, s.teamText)}>{text}</p>
          </div>
          <ul className={s.roles} data-reveal>
            {roles.map(({ icon, tone, name }) => (
              <li key={name}>
                <Icon name={icon} tone={tone} />
                {name}
              </li>
            ))}
          </ul>
        </div>
        <dl className={s.stats} data-reveal>
          {stats.map(({ value, label }) => (
            <div key={label}>
              <dt>{label}</dt>
              <dd>{value}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
