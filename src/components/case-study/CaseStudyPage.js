import ScrollStage from "@/components/home/ScrollStage";
import Faq from "@/components/service/Faq";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import CaseHero from "./CaseHero";
import VideoEmbed from "./VideoEmbed";
import s from "./CaseStudy.module.css";

const TONES = ["var(--coral)", "var(--orange)", "var(--teal)", "#7150e8", "var(--ink)"];
const pad = (n) => String(n).padStart(2, "0");

/** Small numbered label above a section heading, e.g. "01 The challenge". */
function Kicker({ n, children }) {
  return (
    <p className={s.kicker}>
      <span>{pad(n)}</span>
      {children}
    </p>
  );
}

function Challenge({ n, label, title, accent, lead, text }) {
  return (
    <section className={cx(ui.band, ui.light, s.white)} aria-labelledby="challenge-title">
      <div className={cx(ui.wrap, s.split)}>
        <div data-reveal>
          <Kicker n={n}>{label}</Kicker>
          <h2 id="challenge-title" className={s.h2}>
            {title} <Accent>{accent}</Accent>
          </h2>
        </div>
        <div className={s.body} data-reveal>
          <p className={s.bigText}>{lead}</p>
          {text.map((p) => (
            <p key={p}>{p}</p>
          ))}
        </div>
      </div>
    </section>
  );
}

function Films({ n, label, title, accent, text, items }) {
  return (
    <section className={cx(ui.band, ui.light)} aria-labelledby="films-title">
      <div className={ui.wrap}>
        <div className={s.split}>
          <div data-reveal>
            <Kicker n={n}>{label}</Kicker>
            <h2 id="films-title" className={s.h2}>
              {title} <Accent>{accent}</Accent>
            </h2>
          </div>
          {text && (
            <p className={cx(s.body, s.bigText)} data-reveal>
              {text}
            </p>
          )}
        </div>

        <ol className={s.films}>
          {items.map((film, i) => (
            <li key={film.name} className={s.film} data-reveal>
              <div className={s.filmMedia}>
                <VideoEmbed youtube={film.youtube} poster={film.image} title={film.videoTitle} />
              </div>
              <div className={s.filmCopy}>
                <p className={s.filmName}>
                  <span style={{ background: TONES[i % TONES.length] }}>{pad(i + 1)}</span>
                  {film.name}
                </p>
                <h3>{film.title}</h3>
                <p className={s.filmIntro}>{film.intro}</p>
                <dl className={s.points}>
                  {film.points.map((point) => (
                    <div key={point.title}>
                      <dt>{point.title}</dt>
                      <dd>{point.text}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Lessons({ n, label, title, accent, items, roles }) {
  return (
    <section className={cx(ui.band, ui.light, s.white)} aria-labelledby="lessons-title">
      <div className={ui.wrap}>
        <div data-reveal>
          <Kicker n={n}>{label}</Kicker>
          <h2 id="lessons-title" className={s.h2}>
            {title} <Accent>{accent}</Accent>
          </h2>
        </div>

        <ul className={s.cards}>
          {items.map((item, i) => (
            <li key={item.title} data-reveal>
              <span className={s.num} style={{ background: TONES[i % TONES.length] }}>
                {pad(i + 1)}
              </span>
              <h3>{item.title}</h3>
              <p>{item.text}</p>
            </li>
          ))}
        </ul>

        {roles && (
          <div className={s.roles} data-reveal>
            <h3>{roles.title}</h3>
            <dl>
              {roles.items.map((role) => (
                <div key={role.name}>
                  <dt>{role.name}</dt>
                  <dd>{role.text}</dd>
                </div>
              ))}
            </dl>
            {roles.note && <p className={s.note}>{roles.note}</p>}
          </div>
        )}
      </div>
    </section>
  );
}

function Result({ n, label, title, accent, text, stats, details, sources }) {
  return (
    <section className={cx(ui.band, s.result)} aria-labelledby="result-title">
      <div className={ui.wrap}>
        {stats && (
          <ul className={s.stats} data-reveal>
            {stats.map(({ value, label: statLabel }) => (
              <li key={statLabel}>
                <strong>{value}</strong>
                <span>{statLabel}</span>
              </li>
            ))}
          </ul>
        )}

        <div className={s.resultGrid}>
          <div data-reveal>
            <Kicker n={n}>{label}</Kicker>
            <h2 id="result-title" className={s.h2}>
              {title} <Accent tone="coral">{accent}</Accent>
            </h2>
            {text.map((p) => (
              <p key={p} className={s.resultText}>
                {p}
              </p>
            ))}
            {sources && (
              <p className={s.sources}>
                Sources:{" "}
                {sources.map((src, i) => (
                  <span key={src.href}>
                    {i > 0 && ", "}
                    <a href={src.href} target="_blank" rel="noopener noreferrer">
                      {src.label}
                    </a>
                  </span>
                ))}
              </p>
            )}
          </div>
          <div data-reveal>
            <h3 className={s.detailsTitle}>Project details</h3>
            <dl className={s.details}>
              {details.map(({ label: detailLabel, value }) => (
                <div key={detailLabel}>
                  <dt>{detailLabel}</dt>
                  <dd>{value}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}

function Cta({ title, accent, text, button }) {
  return (
    <section className={s.ctaBand}>
      <div className={ui.wrap}>
        <div className={s.cta} data-reveal>
          <div>
            <h2>
              {title} <Accent>{accent}</Accent>
            </h2>
            <p>{text}</p>
          </div>
          <div className={ui.btnRow}>
            <Button href={button.href} className={s.ctaBtn}>
              {button.label}
            </Button>
            <Button href="/book-a-meeting" className={s.ctaGhost}>
              Book a meeting
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

/**
 * A case study at /work/<slug>. Content comes from src/data/case-studies;
 * sections that a study doesn't have are skipped and the rest are numbered in order.
 */
export default function CaseStudyPage({ study }) {
  const { client, hero, challenge, films, lessons, result, faq, cta } = study;
  let n = 0;

  return (
    <>
      <ScrollStage>
        <CaseHero client={client} {...hero} />
        {challenge && <Challenge n={++n} {...challenge} />}
        {films && <Films n={++n} {...films} />}
        {lessons && <Lessons n={++n} {...lessons} />}
        {result && <Result n={++n} {...result} />}
        {faq && <Faq {...faq} cta={{ href: "/book-a-meeting", label: "Book a meeting" }} />}
        {cta && <Cta {...cta} />}
      </ScrollStage>
    </>
  );
}
