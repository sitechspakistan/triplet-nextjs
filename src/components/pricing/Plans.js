"use client";

import { useState } from "react";
import Accent from "@/components/ui/Accent";
import FlipText from "@/components/ui/FlipText";
import QuoteButton from "@/components/site/QuoteButton";
import { TONES } from "@/components/service/Icon";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import CompareModal from "./CompareModal";
import s from "./Pricing.module.css";

const money = (n) => `$${n.toLocaleString("en-US")}`;

function Tick() {
  return (
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path d="M5 12.5l4.5 4.5L19 7.5" />
    </svg>
  );
}

/**
 * The three monthly plans with a monthly/annual switch, then the single-video
 * option. "Compare the plans" on each card opens the pop-up with `details`
 * (the plan and competitor tables, the enterprise offer and the terms).
 */
export default function Plans({ plans, annualMonths, single, details }) {
  const [annual, setAnnual] = useState(false);
  const [comparing, setComparing] = useState(false);

  return (
    <section id="plans" className={cx(ui.band, s.plansBand)} aria-labelledby="plans-title">
      <div className={ui.wrap}>
        <div className={s.plansHead}>
          <h2 id="plans-title" data-reveal>
            Pick a plan, <Accent tone="orange">get video every month.</Accent>
          </h2>
          <div className={s.billing} role="group" aria-label="Billing period">
            <button type="button" aria-pressed={!annual} onClick={() => setAnnual(false)}>
              <FlipText>Monthly</FlipText>
            </button>
            <button type="button" aria-pressed={annual} onClick={() => setAnnual(true)}>
              <FlipText>Annual</FlipText> <span className={s.save}>2 months free</span>
            </button>
          </div>
        </div>

        <ul className={s.plans}>
          {plans.map(({ id, name, tone, popular, who, price, summary, features }) => {
            const monthly = annual ? Math.round((price * annualMonths) / 12) : price;
            return (
              <li key={id} className={cx(s.plan, popular && s.popular)} style={{ "--tone": TONES[tone] }} data-reveal>
                {popular && <span className={s.badge}>Most popular</span>}
                <h3>{name}</h3>
                <p className={s.who}>{who}</p>
                <p className={s.price}>
                  <strong>{money(monthly)}</strong>
                  <span>/mo</span>
                </p>
                <p className={s.billed}>
                  {annual ? `${money(monthly * 12)} billed yearly` : "Billed monthly, cancel anytime"}
                </p>
                <p className={s.summary}>{summary}</p>
                <QuoteButton variant={popular ? "hot" : undefined} className={s.planCta}>
                  Start {name}
                </QuoteButton>
                <button type="button" className={s.compareLink} onClick={() => setComparing(true)}>
                  Compare the plans
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    <path d="M9 6l6 6-6 6" />
                  </svg>
                </button>
                <ul className={s.features}>
                  {features.map((f) => (
                    <li key={f}>
                      <Tick />
                      {f}
                    </li>
                  ))}
                </ul>
              </li>
            );
          })}
        </ul>

        <div className={s.single} data-reveal>
          <div>
            <p className={s.kicker}>{single.kicker}</p>
            <h3>{single.title}</h3>
            <ul>
              {single.points.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </div>
          <p className={s.singlePrice}>
            <strong>{single.price}</strong>
            <span>one video</span>
          </p>
          <QuoteButton variant="hot">Get one video</QuoteButton>
        </div>
      </div>

      <CompareModal open={comparing} onClose={() => setComparing(false)} plans={plans} {...details} />
    </section>
  );
}
