import Image from "next/image";
import Link from "next/link";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./ServiceCases.module.css";

export default function ServiceCases({ title, accent, featured, results }) {
  return (
    <section id="work" className={cx(ui.band, s.section)} aria-labelledby="work-title">
      <div className={ui.wrap}>
        <div className={ui.headRow}>
          <h2 id="work-title" data-reveal>
            {title} <Accent tone="orange">{accent}</Accent>
          </h2>
          <Button href="/portfolio">See all work</Button>
        </div>

        <div className={s.grid}>
          <Link href={featured.href} className={cx(s.card, s.featured)} data-reveal>
            <div className={s.media}>
              <Image src={featured.image} alt={featured.alt} fill sizes="(max-width: 820px) 100vw, 56vw" />
            </div>
            <div className={s.body}>
              <ul className={s.tags}>
                {featured.tags.map((tag) => (
                  <li key={tag} className={ui.tag}>
                    {tag}
                  </li>
                ))}
              </ul>
              <h3>
                {featured.title} <Accent tone="orange">{featured.accent}</Accent>
              </h3>
              <p>{featured.text}</p>
              <span className={s.more}>Read the case study</span>
            </div>
          </Link>

          {results.map(({ sector, client, stat, text, bg }) => (
            <Link
              key={client}
              href="/portfolio"
              className={cx(s.card, s.result)}
              style={{ background: bg }}
              data-reveal
            >
              <div>
                <small>{sector}</small>
                <h3>{client}</h3>
              </div>
              <div>
                <strong>{stat}</strong>
                <p>{text}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
