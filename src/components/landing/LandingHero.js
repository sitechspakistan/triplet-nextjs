import BackersMarquee from "@/components/home/BackersMarquee";
import Stars from "@/components/service/Stars";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./Landing.module.css";

/**
 * Landing page hero. `children` is the video: beside the copy by default, or
 * full width under centred copy with `centered`.
 */
export default function LandingHero({ tag, title, accent, lead, secondary, centered = false, children }) {
  return (
    <section className={cx(s.hero, centered && s.heroCentered)} aria-labelledby="hero-title">
      <div className={ui.wrap}>
        <div className={s.heroGrid}>
          <div className={s.heroCopy}>
            <p className={ui.tag}>{tag}</p>
            <h1 id="hero-title">
              {title}{" "}
              <Accent tone="orange" block>
                {accent}
              </Accent>
            </h1>
            <p className={cx(ui.lead, s.heroLead)}>{lead}</p>
            <div className={cx(ui.btnRow, s.heroButtons)}>
              <Button href="/book-a-meeting" variant="hot">
                Book a call
              </Button>
              <Button href={secondary.href}>{secondary.label}</Button>
            </div>
            <p className={s.proof}>
              <Stars size={16} />
              <span>
                <b>5.0</b> on Clutch · <b>$850M+</b> raised by our clients
              </span>
            </p>
          </div>
          {children}
        </div>

        <div className={s.backers}>
          <BackersMarquee />
        </div>
      </div>
    </section>
  );
}
