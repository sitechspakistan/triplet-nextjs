import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import SectionHead from "./SectionHead";
import s from "./Sections.module.css";

const TONE = { teal: "var(--teal)", coral: "var(--coral)", orange: "var(--orange)", violet: "#8e88ff" };

/** Bento grid of the six things we make, from the original home page. */
export default function UseCases({ eyebrow, title, accent, lead, link, items }) {
  return (
    <section className={cx(ui.band, s.useBand)} aria-labelledby="use-title">
      <div className={ui.wrap}>
        <SectionHead id="use-title" eyebrow={eyebrow} title={title} accent={accent} lead={lead}>
          <Button href={link.href}>
            {link.label} <span aria-hidden="true">→</span>
          </Button>
        </SectionHead>

        <ul className={s.bento}>
          {items.map(({ tag, tone, title, text, image, href, cta, wide }, i) => (
            <li
              key={title}
              className={cx(s.use, i === 0 && s.useBig, wide && s.useWide)}
              style={{ "--tone": TONE[tone] }}
              data-reveal
            >
              <Link href={href}>
                <span className={s.useArt}>
                  <Image src={image} alt="" fill sizes="(max-width: 900px) 100vw, 40vw" />
                </span>
                <span className={s.useCopy}>
                  <span className={s.useTag}>{tag}</span>
                  <h3>{title}</h3>
                  <span className={s.useText}>{text}</span>
                  <span className={s.useMore}>
                    {cta || "Learn more"} <span aria-hidden="true">→</span>
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
