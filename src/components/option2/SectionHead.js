import Accent from "@/components/ui/Accent";
import s from "./SectionHead.module.css";

/**
 * Two-column section heading: eyebrow and title on the left, supporting text
 * and an optional action (children) on the right, aligned to the title's base.
 */
export default function SectionHead({ id, eyebrow, title, accent, tone = "orange", lead, children }) {
  return (
    <div className={s.head}>
      <div>
        <p className={s.eyebrow}>{eyebrow}</p>
        <h2 id={id} data-reveal>
          {title}{" "}
          <Accent tone={tone} block>
            {accent}
          </Accent>
        </h2>
      </div>
      <div className={s.side} data-reveal>
        <p>{lead}</p>
        {children}
      </div>
    </div>
  );
}
