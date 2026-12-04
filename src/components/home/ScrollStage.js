"use client";

import { useRef } from "react";
import { MEDIA, ScrollTrigger, gsap, useGSAP } from "@/lib/gsap";

/**
 * Wraps the scroll-animated page. React runs a parent's effects after its
 * children's, so by the time this one runs every section has created its
 * ScrollTriggers; it then:
 *  - fades up `[data-reveal]` elements and pops in `[data-reveal-stars]` icons,
 *  - sorts all triggers into page order and measures them once,
 *  - re-measures after web fonts load (text height shifts pin positions),
 *  - turns in-page anchor links into smooth GSAP scrolls that respect pins.
 */
export default function ScrollStage({ children }) {
  const root = useRef(null);

  useGSAP(
    (context, contextSafe) => {
      const mm = gsap.matchMedia();
      mm.add(MEDIA.motion, () => {
        gsap.utils.toArray("[data-reveal]", root.current).forEach((el) => {
          gsap.from(el, {
            y: 40,
            autoAlpha: 0,
            duration: 0.8,
            ease: "power3.out",
            scrollTrigger: { trigger: el, start: "top 88%" },
          });
        });

        gsap.utils.toArray("[data-reveal-stars]", root.current).forEach((group) => {
          gsap.from(group.children, {
            scale: 0,
            rotation: -90,
            stagger: 0.08,
            duration: 0.5,
            ease: "back.out(3)",
            scrollTrigger: { trigger: group, start: "top 85%" },
          });
        });
      });

      ScrollTrigger.sort();
      ScrollTrigger.refresh();

      let active = true;
      document.fonts?.ready.then(() => active && ScrollTrigger.refresh());

      // Smooth scrolling for links such as "/#process" (header nav lives outside this tree).
      const onClick = contextSafe((event) => {
        const link = event.target.closest?.("a[href*='#']");
        if (!link || link.origin !== location.origin || link.pathname !== location.pathname) return;
        const target = link.hash && document.getElementById(link.hash.slice(1));
        if (!target) return;
        event.preventDefault();
        const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
        // Pinned scenes sit under the header by design; other sections clear it.
        const headerHeight = parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h"));
        gsap.to(window, {
          scrollTo: { y: target, offsetY: target.closest(".pin-spacer") ? 0 : headerHeight, autoKill: true },
          duration: reduce ? 0 : 1,
          ease: "power2.inOut",
        });
        history.replaceState(null, "", link.hash);
      });
      document.addEventListener("click", onClick);

      return () => {
        active = false;
        document.removeEventListener("click", onClick);
      };
    },
    { scope: root }
  );

  return <div ref={root}>{children}</div>;
}
