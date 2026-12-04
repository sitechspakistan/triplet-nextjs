import Link from "next/link";
import { cx } from "@/lib/cx";
import ui from "./ui.module.css";

/**
 * Pill button. Renders a Link when `href` is given, otherwise a <button>.
 * variant: "ghost" (outlined) | "hot" (orange fill); size: "md" | "sm"
 */
export default function Button({ href, variant = "ghost", size = "md", className, ...props }) {
  const classes = cx(ui.btn, variant === "hot" && ui.hot, size === "sm" && ui.small, className);

  if (href) return <Link href={href} className={classes} {...props} />;
  return <button type="button" className={classes} {...props} />;
}
