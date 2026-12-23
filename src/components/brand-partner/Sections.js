import Link from "next/link";
import form from "@/components/service/Contact.module.css";
import Stars from "@/components/service/Stars";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { STUDIO } from "@/data/services/shared";
import { cx } from "@/lib/cx";
import Engraving from "./Engraving";
import LogoDrawing from "./LogoDrawing";
import QuoteForm from "./QuoteForm";
import s from "./BrandPartner.module.css";
import c from "./Contact.module.css";

// The sections of /brand-partner that need no JavaScript of their own.

/** Two client results; placed under the films, on the same band. */
export function Results({ items }) {
  return (
    <div className={s.results}>
      {items.map(({ figure, name, text, link }) => (
        <article key={name}>
          <Engraving figure={figure} label={figure} />
          <h3 data-reveal>{name}</h3>
          <p data-reveal>
            {text} {link && <Link href={link.href}>{link.label}</Link>}
          </p>
        </article>
      ))}
    </div>
  );
}

export function Ways({ title, accent, lead, items, videoOnly }) {
  return (
    <section id="ways" className={cx(ui.band, s.dark)} aria-labelledby="ways-title">
      <div className={ui.wrap}>
        <div className={cx(ui.headRow, s.heading)}>
          <h2 id="ways-title" data-reveal>
            {title}{" "}
            <Accent tone="orange" block>
              {accent}
            </Accent>
          </h2>
          <p>{lead}</p>
        </div>
        <div className={s.ways}>
          {items.map(({ figure, name, text, list, terms, cta }) => (
            <article key={name} data-reveal>
              <Engraving figure={figure} />
              <h3>{name}</h3>
              <p>{text}</p>
              <ul>
                {list.map((point) => (
                  <li key={point}>{point}</li>
                ))}
              </ul>
              <p className={s.terms}>{terms}</p>
              <Button href="#contact">{cta}</Button>
            </article>
          ))}
        </div>
        <p className={s.videoOnly}>
          {videoOnly.text} <Link href={videoOnly.link.href}>{videoOnly.link.label}</Link>
        </p>
      </div>
    </section>
  );
}

export function Team({ figure, title, accent, lead, roles }) {
  return (
    <section className={cx(ui.band, ui.light, s.paper)} aria-labelledby="team-title">
      <div className={cx(ui.wrap, s.team)}>
        <div className={s.side}>
          <Engraving figure={figure} label={figure} />
          <h2 id="team-title" data-reveal>
            {title}{" "}
            <Accent tone="red" block>
              {accent}
            </Accent>
          </h2>
          <p className={s.note}>{lead}</p>
        </div>
        <dl>
          {roles.map(({ name, text }) => (
            <div key={name} data-reveal>
              <dt>{name}</dt>
              <dd>{text}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}

export function Reviews({ figure, text, items }) {
  return (
    <section className={cx(ui.band, s.dark, s.raised)} aria-label="Client reviews">
      <div className={cx(ui.wrap, s.reviews)}>
        <div>
          <Engraving figure={figure} label={figure} />
          <Stars size={30} reveal className={s.stars} />
          <p className={s.note}>{text}</p>
          <Button href={STUDIO.clutch} className={s.more} target="_blank" rel="noopener">
            Read all reviews on Clutch
          </Button>
        </div>
        <div>
          {items.map(({ quote, by }) => (
            <figure key={by} data-reveal>
              <blockquote>
                <Accent>“{quote}”</Accent>
              </blockquote>
              <figcaption>{by}</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

export function Contact({ title, accent, lead, ...fields }) {
  const [phone] = STUDIO.phones;
  return (
    <section id="contact" className={cx(ui.band, s.dark, form.section, c.section)} aria-labelledby="contact-title">
      <LogoDrawing place="contact" className={c.drawing} />
      <div className={cx(ui.wrap, form.grid, c.content)}>
        <div>
          <h2 id="contact-title" data-reveal>
            {title} <Accent tone="orange">{accent}</Accent>
          </h2>
          <p className={s.note}>{lead}</p>
          <address className={c.links}>
            <Link href="/book-a-meeting">Pick a time for a free session</Link>
            <a href={phone.href}>{phone.label}</a>
            <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
          </address>
        </div>
        <QuoteForm {...fields} />
      </div>
    </section>
  );
}
