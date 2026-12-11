import Image from "next/image";
import Link from "next/link";
import { FOOTER_NAV } from "@/data/nav";
import { STUDIO } from "@/data/services/shared";
import s from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={s.footer}>
      <div className={s.inner}>
        <div className={s.grid}>
          <div className={s.brand}>
            <Image src="/images/home/logo.png" alt="Creative Triplet" width={92} height={44} />
            <p>Animated explainer, app demo, product and training videos. {STUDIO.city}.</p>
            {/* Email and phone hidden for now.
            <address>
              <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
              <a href={STUDIO.phones[0].href}>{STUDIO.phones[0].label}</a>
            </address>
            */}
          </div>

          {FOOTER_NAV.map(({ title, links, external }) => (
            <nav key={title} aria-label={title}>
              <h2>{title}</h2>
              <ul>
                {links.map(({ label, href }) => (
                  <li key={href}>
                    {external ? (
                      <a href={href} target="_blank" rel="noopener">
                        {label}
                      </a>
                    ) : (
                      <Link href={href}>{label}</Link>
                    )}
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <p className={s.copy}>© {new Date().getFullYear()} CreativeTriplet. All rights reserved.</p>
      </div>
    </footer>
  );
}
