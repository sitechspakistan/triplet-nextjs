import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import Icon from "@/components/service/Icon";
import s from "./About.module.css";

export default function AboutValues({ title, accent, text, items }) {
  return (
    <section className={ui.band} aria-labelledby="values-title">
      <div className={ui.wrap}>
        <div className={ui.headRow}>
          <h2 id="values-title" data-reveal>
            {title} <Accent tone="coral">{accent}</Accent>
          </h2>
          <p>{text}</p>
        </div>

        <ul className={s.values}>
          {items.map(({ icon, tone, title, text }) => (
            <li key={title} data-reveal>
              <Icon name={icon} tone={tone} className={s.valueIcon} />
              <h3>{title}</h3>
              <p>{text}</p>
            </li>
          ))}
        </ul>

        <div className={cx(ui.btnRow, s.valuesCta)}>
          <Button href="#contact" variant="hot">
            Let&apos;s start something amazing
          </Button>
        </div>
      </div>
    </section>
  );
}
