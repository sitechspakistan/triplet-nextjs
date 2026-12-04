import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import { KIT_POINTS } from "@/data/home";
import KitForm from "./KitForm";
import s from "./LeadKit.module.css";

/** Lead magnet: the free Demo Script Kit. */
export default function LeadKit() {
  return (
    <section id="kit" className={ui.band}>
      <div className={cx(ui.wrap, s.grid)}>
        <div>
          <h2 data-reveal>
            Get the script structure behind <Accent tone="orange">our best explainers.</Accent>
          </h2>
          <p className={s.lede}>The free Demo Script Kit. It&apos;s what we use on every SaaS and startup project.</p>
          <ul className={s.points}>
            {KIT_POINTS.map((point) => (
              <li key={point} data-reveal>
                {point}
              </li>
            ))}
          </ul>
        </div>
        <KitForm />
      </div>
    </section>
  );
}
