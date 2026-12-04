"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import Button from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import { MAIN_NAV } from "@/data/nav";
import s from "./SiteHeader.module.css";

const isActive = (pathname, href) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

function Chevron() {
  return (
    <svg viewBox="0 0 12 12" aria-hidden="true">
      <path d="M2.5 4.5 6 8l3.5-3.5" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

/** Desktop menu with a Services dropdown, and a full-screen menu on small screens. */
export default function SiteNav() {
  const pathname = usePathname() ?? "/";
  const [menuOpen, setMenuOpen] = useState(false); // mobile panel
  const [dropdown, setDropdown] = useState(null); // label of the open desktop dropdown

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

  // A click anywhere outside the open dropdown closes it.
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

  const linkProps = (href) => ({
    href,
    onClick: close,
    "aria-current": pathname === href ? "page" : undefined,
    className: isActive(pathname, href) ? s.active : undefined,
  });

  return (
    <>
      <nav className={s.nav} aria-label="Main">
        <ul>
          {MAIN_NAV.map(({ label, href, children }) => (
            <li
              key={href}
              className={children && s.hasMenu}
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
                  <ul className={cx(s.dropdown, dropdown === label && s.open)}>
                    {children.map((child) => (
                      <li key={child.href}>
                        <Link {...linkProps(child.href)}>{child.label}</Link>
                      </li>
                    ))}
                  </ul>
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
          <ul>
            {MAIN_NAV.map(({ label, href, children }) => (
              <li key={href}>
                <Link {...linkProps(href)}>{label}</Link>
                {children && (
                  <ul className={s.sub}>
                    {children.map((child) => (
                      <li key={child.href}>
                        <Link {...linkProps(child.href)}>{child.label}</Link>
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
        </nav>
        <Button href="/get-a-quote" variant="hot" onClick={close}>
          Get a quote
        </Button>
      </div>
    </>
  );
}
