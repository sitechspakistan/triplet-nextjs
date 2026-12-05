import Link from "next/link";
import { STUDIO } from "@/data/services";
import s from "./FloatingActions.module.css";

const phone = STUDIO.phones[0];

/**
 * "Call now" and "Book a meeting" tabs pinned to the right edge. Only the icon
 * shows until you hover or focus a tab, then it slides out with its label.
 * On phones they become two round buttons in the bottom-left corner.
 */
export default function FloatingActions() {
  return (
    <nav className={s.dock} aria-label="Contact us">
      <a className={`${s.tab} ${s.call}`} href={phone.href}>
        <span className={s.icon} aria-hidden="true">
          <svg viewBox="0 0 24 24">
            <path d="M6.6 10.8a15.1 15.1 0 0 0 6.6 6.6l2.2-2.2a1 1 0 0 1 1-.25 11.4 11.4 0 0 0 3.6.57 1 1 0 0 1 1 1V20a1 1 0 0 1-1 1A17 17 0 0 1 3 4a1 1 0 0 1 1-1h3.5a1 1 0 0 1 1 1c0 1.25.2 2.45.57 3.57a1 1 0 0 1-.25 1z" />
          </svg>
        </span>
        <span className={s.text}>
          <b>Call now</b>
          <small>{phone.label}</small>
        </span>
      </a>

      <Link className={`${s.tab} ${s.meet}`} href="/book-a-metting">
        <span className={s.icon} aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" strokeWidth="2" strokeLinecap="round">
            <rect x="3.5" y="5" width="17" height="15.5" rx="3" />
            <path d="M3.5 10h17M8 3v4M16 3v4" />
            <circle className={s.dot} cx="12" cy="15" r="2" />
          </svg>
        </span>
        <span className={s.text}>
          <b>Book a meeting</b>
          <small>Pick a time that suits you</small>
        </span>
      </Link>
    </nav>
  );
}
