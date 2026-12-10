"use client";

import { useRouter } from "next/navigation";
import Button from "@/components/ui/Button";

/**
 * "Get a quote" everywhere on the site: smooth-scrolls to the page's own form
 * section (#contact). Pages without one send the visitor to the home page form.
 */
export default function QuoteButton({ children = "Get a quote", onClick, ...props }) {
  const router = useRouter();

  const go = (e) => {
    onClick?.(e);
    e.preventDefault();
    // Handled here, so ScrollStage's document-level anchor handler doesn't scroll as well.
    e.stopPropagation();
    const form = document.getElementById("contact");
    if (form) {
      const smooth = !matchMedia("(prefers-reduced-motion: reduce)").matches;
      // Wait a frame so a closing mobile menu can release its scroll lock first.
      requestAnimationFrame(() =>
        requestAnimationFrame(() => form.scrollIntoView({ behavior: smooth ? "smooth" : "auto", block: "start" }))
      );
      history.replaceState(null, "", "#contact");
    } else {
      router.push("/#contact");
    }
  };

  return (
    <Button href="#contact" onClick={go} {...props}>
      {children}
    </Button>
  );
}
