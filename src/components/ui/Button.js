import { Children } from "react";
import Link from "next/link";
import { cx } from "@/lib/cx";
import FlipText from "./FlipText";
import ui from "./ui.module.css";

/** Wraps the button's text in FlipText, leaving icons and other elements as they are. */
function flipLabels(children) {
  const parts = [];
  for (const child of Children.toArray(children)) {
    const last = parts.length - 1;
    const isText = typeof child === "string" || typeof child === "number";
    // "Start {name}" arrives as two strings; join them into one label.
    if (isText && typeof parts[last] === "string") parts[last] += child;
    else parts.push(isText ? String(child) : child);
  }
  return parts.map((part, i) =>
    typeof part === "string" && part.trim() ? <FlipText key={i}>{part.trim()}</FlipText> : part
  );
}

/**
 * Pill button. Renders a Link when `href` is given, otherwise a <button>.
 * variant: "ghost" (outlined) | "hot" (orange fill); size: "md" | "sm"
 */
export default function Button({ href, variant = "ghost", size = "md", className, children, ...props }) {
  const classes = cx(ui.btn, variant === "hot" && ui.hot, size === "sm" && ui.small, className);

  const content = flipLabels(children);

  if (href) {
    return (
      <Link href={href} className={classes} {...props}>
        {content}
      </Link>
    );
  }
  return (
    <button type="button" className={classes} {...props}>
      {content}
    </button>
  );
}
