import VimeoLoop from "@/components/classic/VimeoLoop";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./Landing.module.css";

/** Clients' funding rounds next to the videos we made: the first one large, the others side by side. */
export default function FundingRounds({ title, accent, lead, items, note }) {
  return (
    <section id="rounds" className={cx(ui.band, ui.light)} aria-labelledby="rounds-title">
      <div className={ui.wrap}>
        <div className={cx(ui.headRow, s.heading)}>
          <h2 id="rounds-title" data-reveal>
            {title}{" "}
            <Accent tone="red" block>
              {accent}
            </Accent>
          </h2>
          <p className={s.headNote}>{lead}</p>
        </div>

        <ul className={s.rounds}>
          {items.map(({ client, field, amount, round, text, video }, i) => (
            <li key={client} className={cx(s.round, i === 0 && s.roundLarge)} data-reveal>
              <VimeoLoop
                video={video}
                title={`${client} video by Creative Triplet`}
                sizes={i === 0 ? "(max-width: 900px) 100vw, 60vw" : "(max-width: 900px) 100vw, 50vw"}
              />
              <div className={s.roundBody}>
                <p className={s.amount}>{amount}</p>
                <p className={s.roundName}>{round}</p>
                <h3>
                  {client} <span>{field}</span>
                </h3>
                <p className={s.roundText}>{text}</p>
              </div>
            </li>
          ))}
        </ul>
        <p className={s.footnote}>{note}</p>
      </div>
    </section>
  );
}
