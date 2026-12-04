import Image from "next/image";
import Link from "next/link";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./ServiceGrid.module.css";

/** Picture cards linking to each service page (used on /services). */
export default function ServiceGrid({ title, accent, intro, links }) {
  return (
    <section className={cx(ui.band, s.section)} aria-labelledby="services-title">
      <div className={ui.wrap}>
        <div className={ui.headRow}>
          <h2 id="services-title" data-reveal>
            {title} <Accent tone="coral">{accent}</Accent>
          </h2>
          <p>{intro}</p>
        </div>

        <ul className={s.grid}>
          {links.map(({ href, label, image, text, tone }, i) => (
            <li key={href} data-reveal>
              <Link href={href} className={s.card}>
                <div className={s.thumb}>
                  <Image src={image} alt="" fill sizes="(max-width: 700px) 100vw, 50vw" priority={i < 2} />
                </div>
                <div className={s.body}>
                  <h3>
                    {label}
                    <svg viewBox="0 0 24 24" aria-hidden="true" className={ui[tone]}>
                      <path
                        d="M5 12h14M13 6l6 6-6 6"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2.2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </h3>
                  <p>{text}</p>
                </div>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
