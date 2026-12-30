import Image from "next/image";
import b from "@/components/booking/Booking.module.css";
import CalEmbed from "@/components/booking/CalEmbed";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { LOOKS } from "@/data/new-year";
import { cx } from "@/lib/cx";
import Phone from "./Phone";
import SampleVideo from "./SampleVideo";
import s from "./NewYear.module.css";

const Star = ({ className }) => (
  <svg viewBox="0 0 24 24" className={className}>
    <path d="M12 0c1 7.5 4.5 11 12 12-7.5 1-11 4.5-12 12-1-7.5-4.5-11-12-12 7.5-1 11-4.5 12-12z" />
  </svg>
);

/** Copy on the left; on the right a phone playing the video, between two other looks. */
export function Hero({ tag, title, accent, lead, note, createPath }) {
  const [main, left, right] = LOOKS;
  return (
    <section className={s.hero} aria-labelledby="hero-title">
      <div className={cx(ui.wrap, s.heroGrid)}>
        <div>
          <p className={ui.tag}>{tag}</p>
          <h1 id="hero-title">
            {title}{" "}
            <Accent tone="orange" block>
              {accent}
            </Accent>
          </h1>
          <p className={cx(ui.lead, s.heroLead)}>{lead}</p>
          <div className={ui.btnRow}>
            <Button href={createPath} variant="hot">
              Create yours
            </Button>
            <Button href="#looks">See the four looks</Button>
          </div>
          <p className={s.note}>
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 6h18v12H3zM3 7l9 7 9-7" />
            </svg>
            {note}
          </p>
        </div>

        <div className={s.fan}>
          {[left, right].map((look, i) => (
            <div key={look.id} className={cx(s.fanSide, i === 0 ? s.fanLeft : s.fanRight)}>
              <Phone look={look} white>
                <Image src={`/new-year/${look.id}-sample.jpg`} alt="" fill sizes="(max-width: 900px) 40vw, 235px" />
              </Phone>
            </div>
          ))}
          <div className={s.fanMain}>
            <Phone look={main}>
              <SampleVideo look={main} auto sizes="(max-width: 900px) 54vw, 310px" />
            </Phone>
          </div>
          <div className={s.stars} data-reveal-stars aria-hidden="true">
            <Star className={s.star1} />
            <Star className={s.star2} />
            <Star className={s.star3} />
          </div>
        </div>
      </div>
    </section>
  );
}

/** The four looks, each with a clip and a link that opens the tool on that look. */
export function Looks({ title, accent, lead, createPath }) {
  return (
    <section id="looks" className={cx(ui.band, s.looksBand)} aria-labelledby="looks-title">
      <div className={ui.wrap}>
        <div className={cx(ui.headRow, s.looksHead)}>
          <h2 id="looks-title" data-reveal>
            {title}{" "}
            <Accent tone="teal" block>
              {accent}
            </Accent>
          </h2>
          <p>{lead}</p>
        </div>
        <ul className={s.looks}>
          {LOOKS.map((look) => (
            <li key={look.id} data-reveal>
              <SampleVideo look={look} sizes="(max-width: 900px) 50vw, 25vw" />
              <h3>{look.name}</h3>
              <p>{look.text}</p>
              <Button
                href={`${createPath}?look=${look.id}`}
                size="sm"
                variant="hot"
                aria-label={`Create yours in ${look.name}`}
              >
                Create yours
              </Button>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

/** Cal.com calendar, on the same black as /book-a-meeting. */
export function Booking({ title, accent, text, link }) {
  return (
    <section id="book" className={cx(ui.band, s.booking)} aria-labelledby="booking-title">
      <div className={ui.wrap}>
        <header className={b.head}>
          <h2 id="booking-title">
            {title} <Accent tone="orange">{accent}</Accent>
          </h2>
          <p className={ui.lead}>{text}</p>
        </header>
        <CalEmbed link={link} />
      </div>
    </section>
  );
}
