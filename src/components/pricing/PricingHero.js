import Link from "next/link";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import { TONES } from "@/components/service/Icon";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import VideoStack from "./VideoStack";
import s from "./Pricing.module.css";

const STAR = "M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7z";

/** Headline offer on the left, a looping reel of our videos on the right, and the short answer to "how much?" underneath. */
export default function PricingHero({ tag, title, accent, lead, videos, answer }) {
  return (
    <section className={s.hero} aria-labelledby="pricing-title">
      <div className={ui.wrap}>
        <nav className={s.crumbs} aria-label="Breadcrumb">
          <ol>
            <li>
              <Link href="/">Home</Link>
            </li>
            <li>
              <span aria-current="page">Pricing</span>
            </li>
          </ol>
        </nav>

        <div className={s.heroGrid}>
          <div className={s.heroCopy}>
            <p className={ui.tag}>{tag}</p>
            <h1 id="pricing-title">
              {title}{" "}
              <Accent tone="orange" block>
                {accent}
              </Accent>
            </h1>
            <p className={cx(ui.lead, s.heroLead)}>{lead}</p>
            <div className={ui.btnRow}>
              <Button href="#contact" variant="hot">
                Get 3 free concepts
              </Button>
              <Button href="#plans">See the plans</Button>
            </div>
            <p className={s.proof}>
              <span className={s.stars} aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <svg key={i} viewBox="0 0 24 24">
                    <path d={STAR} />
                  </svg>
                ))}
              </span>
              <span>
                <b>5.0</b> on Clutch · <b>$850M+</b> raised by our clients
              </span>
            </p>
          </div>

          <VideoStack videos={videos} label="Examples of our explainer videos" />
        </div>

        <aside className={cx(s.answer, s.answerBand)} aria-labelledby="answer-title">
          <div className={s.answerBody}>
            <p className={s.answerLabel}>
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <circle cx="12" cy="12" r="9" />
                <path d="M12 11v5M12 8h.01" />
              </svg>
              Quick answer
            </p>
            <h2 id="answer-title">{answer.question}</h2>
            <p>{answer.text}</p>
          </div>
          <ul className={s.figures}>
            {answer.figures.map(({ value, label, tone }) => (
              <li key={label} style={{ "--tone": TONES[tone] }}>
                <strong>{value}</strong>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
