import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./Faq.module.css";

/** Native <details> accordion: works without JavaScript and is searchable with Ctrl+F. */
export default function Faq({ title, accent, items, cta = { href: "#contact", label: "Book a session" } }) {
  return (
    <section id="faq" className={ui.band} aria-labelledby="faq-title">
      <div className={cx(ui.wrap, s.grid)}>
        <div className={s.side}>
          <h2 id="faq-title" data-reveal>
            {title} <Accent tone="orange">{accent}</Accent>
          </h2>
          <p className={s.note}>Can&apos;t find what you&apos;re looking for? Ask us in a free creative session.</p>
          <div className={s.cta}>
            <Button href={cta.href} variant="hot">
              {cta.label}
            </Button>
          </div>
        </div>

        <div className={s.list}>
          {items.map(({ q, a }, i) => (
            <details key={q} open={i === 0} data-reveal>
              <summary>
                {q}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path d="M12 4v16M4 12h16" stroke="#F99E1C" strokeWidth="2.5" strokeLinecap="round" />
                </svg>
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
