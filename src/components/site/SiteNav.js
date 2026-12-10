"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import QuoteButton from "@/components/site/QuoteButton";
import { TONES } from "@/components/service/Icon";
import { cx } from "@/lib/cx";
import { MAIN_NAV } from "@/data/nav";
import { STUDIO } from "@/data/services/shared";
import s from "./SiteHeader.module.css";

const isActive = (pathname, href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

// Proof shown along the bottom of the Services menu.
const PROOF = [
  { value: "5.0 ★", label: "on Clutch, 15 reviews" },
  { value: "$850M+", label: "raised by our clients" },
  { value: "100%", label: "in-house team" },
];

function Chevron() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

function Arrow() {
  return (
    <svg className={s.go} viewBox="0 0 16 16" aria-hidden="true">
      <path d="M3 8h10M9 4l4 4-4 4" />
    </svg>
  );
}

/** Desktop menu with a Services mega menu, and a full-screen menu on small screens. */
export default function SiteNav() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false); // mobile panel
  const [dropdown, setDropdown] = useState(null); // label of the open desktop menu

  // Escape closes whatever is open; the page behind the mobile menu doesn't scroll.
  useEffect(() => {
    const onKey = (e) => {
      if (e.key !== "Escape") return;
      setMenuOpen(false);
      setDropdown(null);
    };
    document.addEventListener("keydown", onKey);
    document.documentElement.style.overflow = menuOpen ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.documentElement.style.overflow = "";
    };
  }, [menuOpen]);

  // A click anywhere outside the open menu closes it.
  useEffect(() => {
    if (!dropdown) return;
    const onPointer = (e) => !e.target.closest?.(`.${s.hasMenu}`) && setDropdown(null);
    document.addEventListener("pointerdown", onPointer);
    return () => document.removeEventListener("pointerdown", onPointer);
  }, [dropdown]);

  const close = () => {
    setMenuOpen(false);
    setDropdown(null);
  };

  const linkProps = (href, className) => ({
    href,
    onClick: close,
    "aria-current": pathname === href ? "page" : undefined,
    className: cx(className, isActive(pathname, href) && s.active),
  });

  return (
    <>
      <nav className={s.nav} aria-label="Main">
        <ul>
          {MAIN_NAV.map(({ label, href, children }) => (
            <li
              key={href}
              className={cx(children && s.hasMenu, isActive(pathname, href) && s.current)}
              onMouseLeave={children ? () => setDropdown(null) : undefined}
              onBlur={children ? (e) => !e.currentTarget.contains(e.relatedTarget) && setDropdown(null) : undefined}
            >
              <Link {...linkProps(href)}>{label}</Link>
              {children && (
                <>
                  <button
                    type="button"
                    className={s.toggle}
                    aria-expanded={dropdown === label}
                    aria-label={`${label} menu`}
                    onClick={() => setDropdown(dropdown === label ? null : label)}
                  >
                    <Chevron />
                  </button>

                  <div className={cx(s.mega, dropdown === label && s.open)}>
                    <div className={s.megaMain}>
                      <p className={s.megaLabel}>What we make</p>
                      <ul className={s.megaGrid}>
                        {children.map((child) => (
                          <li key={child.href} style={{ "--tone": TONES[child.tone] }}>
                            <Link {...linkProps(child.href, s.megaCard)}>
                              <span className={s.thumb}>
                                <Image src={child.image} alt="" fill sizes="120px" />
                              </span>
                              <span className={s.megaText}>
                                <b>
                                  {child.label} <Arrow />
                                </b>
                                <small>{child.text}</small>
                              </span>
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <aside className={s.megaSide}>
                      <p className={s.megaLabel}>Not sure where to start?</p>
                      <p className={s.megaPitch}>
                        Tell us what you need the video to do. We&apos;ll suggest the format, length and style in one
                        free call.
                      </p>
                      <Button href="/book-a-meeting" variant="hot" size="sm" onClick={close}>
                        Book a free consultation
                      </Button>
                      <Link href={href} onClick={close} className={s.megaAll}>
                        See all services <Arrow />
                      </Link>
                    </aside>

                    <ul className={s.megaProof}>
                      {PROOF.map(({ value, label: text }) => (
                        <li key={text}>
                          <b>{value}</b> {text}
                        </li>
                      ))}
                    </ul>
                  </div>
                </>
              )}
            </li>
          ))}
        </ul>
      </nav>

      <button
        type="button"
        className={s.burger}
        aria-expanded={menuOpen}
        aria-controls="mobile-menu"
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        onClick={() => setMenuOpen(!menuOpen)}
      >
        <span />
        <span />
      </button>

      <div id="mobile-menu" className={cx(s.panel, menuOpen && s.panelOpen)} hidden={!menuOpen}>
        <nav aria-label="Main">
          <ul className={s.panelList}>
            {MAIN_NAV.map(({ label, href, children }, i) => (
              <li key={href} style={{ "--i": i }}>
                <Link {...linkProps(href)}>
                  <span className={s.index}>0{i + 1}</span>
                  {label}
                </Link>
                {children && (
                  <ul className={s.sub}>
                    {children.map((child) => (
                      <li key={child.href}>
                        <Link {...linkProps(child.href)}>
                          <span className={s.subThumb}>
                            <Image src={child.image} alt="" fill sizes="64px" />
                          </span>
                          {child.label}
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>

        <div className={s.panelFoot}>
          <div className={s.panelCtas}>
            <QuoteButton variant="hot" onClick={close}>
              Get a quote
            </QuoteButton>
            <Button href="/book-a-meeting" onClick={close}>
              Book a call
            </Button>
          </div>
          <p className={s.contact}>
            <a href={`mailto:${STUDIO.email}`}>{STUDIO.email}</a>
            <a href={STUDIO.phones[0].href}>{STUDIO.phones[0].label}</a>
          </p>
        </div>
      </div>
    </>
  );
}
