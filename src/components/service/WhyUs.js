import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import Icon from "./Icon";
import s from "./WhyUs.module.css";

export default function WhyUs({ text, reasons }) {
  return (
    <section className={cx(ui.band, ui.light)} aria-labelledby="why-title">
      <div className={cx(ui.wrap, s.grid)}>
        <div>
          <h2 id="why-title" data-reveal>
            Why teams choose <Accent>Creative Triplet.</Accent>
          </h2>
          <p className={s.text}>{text}</p>
          <div className={s.cta}>
            <Button href="#contact" variant="hot">
              Start your video
            </Button>
          </div>
        </div>

        <ul className={s.reasons}>
          {reasons.map(({ icon, tone, title, text }) => (
            <li key={title} data-reveal>
              <Icon name={icon} tone={tone} className={s.icon} />
              <div>
                <h3>{title}</h3>
                <p>{text}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
