import { Fragment } from "react";
import Image from "next/image";
import Button from "@/components/ui/Button";
import QuoteButton from "@/components/site/QuoteButton";
import { cx } from "@/lib/cx";
import VimeoLoop from "./VimeoLoop";
import s from "./Classic.module.css";

/** Renders `**bold**` markers in content strings. */
function rich(text) {
  return text
    .split(/\*\*(.+?)\*\*/g)
    .map((part, i) => (i % 2 ? <b key={i}>{part}</b> : <Fragment key={i}>{part}</Fragment>));
}

/** Six use cases, each with a looping Vimeo preview. */
export function ClassicUseCases({ title, titleLine2, lead, items }) {
  return (
    <section className={s.band} aria-labelledby="use-title">
      <div className={s.wrap}>
        <div className={s.center}>
          <h2 id="use-title" className={s.h2} data-reveal>
            {title}
            <br />
            {titleLine2}
          </h2>
          <p className={s.centerLead}>{lead}</p>
        </div>
        <ul className={s.useGrid}>
          {items.map(({ title: name, text, video }) => (
            <li key={name} className={s.useCard} data-reveal>
              <VimeoLoop video={video} title={name} />
              <h3>{name}</h3>
              <p>{rich(text)}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** "Trusted by Fortune 500" card with the client logos in white. */
export function ClassicClients({ title, text, logos }) {
  return (
    <section className={s.clientsBand} aria-labelledby="clients-title">
      <div className={s.wrap}>
        <div className={s.clientsCard}>
          <h2 id="clients-title" className={s.h2} data-reveal>
            {title}
          </h2>
          <p className={s.clientsText}>{text}</p>
          <ul className={s.logoWall}>
            {logos.map((name, i) => (
              <li key={name}>
                <Image
                  src={`/images/option-2/clients/${String(i + 1).padStart(2, "0")}.png`}
                  alt={name}
                  width={140}
                  height={48}
                />
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

/** The three steps, each with a giant number behind its title. */
export function ClassicSteps({ steps }) {
  return (
    <section className={s.band} aria-label="How we work">
      <div className={s.wrap}>
        <ol className={s.steps}>
          {steps.map(({ title, text }, i) => (
            <li key={title} data-reveal>
              <span className={s.stepNum} aria-hidden="true">
                {i + 1}
              </span>
              <p className={s.stepKicker}>Step {i + 1}</p>
              <h3>{title}</h3>
              <p className={s.stepText}>{text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

/** Five client results, alternating video and story from side to side. */
export function ClassicCases({ items }) {
  return (
    <section className={s.band} aria-label="Client results">
      <div className={s.wrap}>
        <div className={s.cases}>
          {items.map(({ title, text, results, cta, href, video }, i) => (
            <article key={title} className={cx(s.case, i % 2 && s.caseFlip)} data-reveal>
              <VimeoLoop video={video} title={title} sizes="(max-width: 900px) 100vw, 50vw" className={s.caseVideo} />
              <div className={s.caseCopy}>
                <h2 className={s.caseTitle}>{title}</h2>
                <p>{text}</p>
                <p className={s.resultsLabel}>Results</p>
                <ul>
                  {results.map((r) => (
                    <li key={r}>{rich(r)}</li>
                  ))}
                </ul>
                {href ? (
                  <Button href={href} className={s.cbtn}>
                    {cta}
                  </Button>
                ) : (
                  <QuoteButton className={s.cbtn}>{cta}</QuoteButton>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
