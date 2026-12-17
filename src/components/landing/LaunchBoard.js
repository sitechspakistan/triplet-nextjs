import { TONES } from "@/components/service/Icon";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./Landing.module.css";

const weekLabel = (start, weeks) => (weeks === 1 ? `Week ${start}` : `Weeks ${start} to ${start + weeks - 1}`);

/** A four-week launch as a schedule: each video is a bar across the weeks it runs. A plain list on phones. */
export default function LaunchBoard({ title, accent, lead, weeks, items, note }) {
  return (
    <section className={ui.band} aria-labelledby="launch-title">
      <div className={ui.wrap}>
        <div className={cx(ui.headRow, s.heading)}>
          <h2 id="launch-title" data-reveal>
            {title}{" "}
            <Accent tone="orange" block>
              {accent}
            </Accent>
          </h2>
          <p className={s.headNote}>{lead}</p>
        </div>

        <div className={s.board}>
          <div className={s.weeks} aria-hidden="true">
            {weeks.map((name, i) => (
              <p key={name}>
                <span>Week {i + 1}</span>
                {name}
              </p>
            ))}
          </div>
          <ul className={s.bars}>
            {items.map(({ name, where, start, weeks: length, tone }) => (
              <li key={name} style={{ "--tone": TONES[tone], "--start": start, "--span": length }} data-reveal>
                <b>{name}</b>
                <span>{where}</span>
                <span className={s.barWeeks}>{weekLabel(start, length)}</span>
              </li>
            ))}
          </ul>
        </div>
        <p className={s.footnote}>{note}</p>
      </div>
    </section>
  );
}
