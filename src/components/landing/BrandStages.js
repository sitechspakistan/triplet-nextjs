import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import landing from "./Landing.module.css";
import s from "./BrandPartner.module.css";

/** What we build at each stage of a company, side by side. */
export default function BrandStages({ title, accent, items }) {
  return (
    <section className={ui.band} aria-labelledby="stages-title">
      <div className={ui.wrap}>
        <h2 id="stages-title" className={landing.heading} data-reveal>
          {title}{" "}
          <Accent tone="orange" block>
            {accent}
          </Accent>
        </h2>
        <ol className={s.stages}>
          {items.map(({ stage, title: name, list }) => (
            <li key={stage} data-reveal>
              <p className={s.stage}>{stage}</p>
              <h3>{name}</h3>
              <ul>
                {list.map((entry) => (
                  <li key={entry}>{entry}</li>
                ))}
              </ul>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
