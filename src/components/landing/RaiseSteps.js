import Icon from "@/components/service/Icon";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./Landing.module.css";

/** Where the video gets used during a raise, from first email to demo day, joined by a line. */
export default function RaiseSteps({ title, accent, items }) {
  return (
    <section className={cx(ui.band, s.raised)} aria-labelledby="uses-title">
      <div className={ui.wrap}>
        <h2 id="uses-title" className={s.heading} data-reveal>
          {title}{" "}
          <Accent tone="orange" block>
            {accent}
          </Accent>
        </h2>
        <ol className={s.path}>
          {items.map(({ icon, tone, title: name, text }) => (
            <li key={name} data-reveal>
              <span className={s.pathIcon}>
                <Icon name={icon} tone={tone} />
              </span>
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
