"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import Button from "@/components/ui/Button";
import { cx } from "@/lib/cx";
import ScrollProgressMark from "./ScrollProgressMark";
import SiteNav from "./SiteNav";
import s from "./SiteHeader.module.css";

/** Sticky site header; it turns glassy with an edge once the page scrolls. */
export default function SiteHeader() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={cx(s.header, scrolled && s.scrolled)}>
      <Link href="/" aria-label="Creative Triplet home" className={s.home}>
        <Image className={s.logo} src="/images/home/logo.png" alt="Creative Triplet" width={75} height={36} priority />
        {/* Shown instead on light-theme pages. */}
        <Image className={s.logoDark} src="/images/home/logo-dark.png" alt="Creative Triplet" width={75} height={36} />
      </Link>

      <SiteNav />

      <div className={s.actions}>
        {/* Light / dark switch, on pages that offer one (see ThemeScope.js). */}
        <div id="theme-slot" className={s.themeSlot} />
        <ScrollProgressMark />
        <Button href="/book-a-meeting" className={s.call}>
          Book a call
        </Button>
        <Button href="/get-a-quote" variant="hot" className={s.quote}>
          Get a quote
          <span className={s.arrow} aria-hidden="true">
            <svg viewBox="0 0 16 16">
              <path d="M4 12 12 4M5.5 4H12v6.5" />
            </svg>
          </span>
        </Button>
      </div>
    </header>
  );
}
