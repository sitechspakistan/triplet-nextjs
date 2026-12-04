import Link from "next/link";
import ui from "@/components/ui/ui.module.css";
import s from "./RelatedServices.module.css";

export default function RelatedServices({ links }) {
  return (
    <section className={s.section} aria-labelledby="related-title">
      <div className={ui.wrap}>
        <h2 id="related-title" className={s.title}>
          More video services
        </h2>
        <ul className={s.grid}>
          {links.map(({ href, label }) => (
            <li key={href} data-reveal>
              <Link href={href}>
                {label}
                <svg viewBox="0 0 24 24" aria-hidden="true">
                  <path
                    d="M5 12h14M13 6l6 6-6 6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2.2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
