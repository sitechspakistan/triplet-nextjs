import { cx } from "@/lib/cx";
import ui from "./ui.module.css";

/** Italic serif highlight used inside headings. tone: teal | coral | orange | red */
export default function Accent({ tone, block = false, children }) {
  return <span className={cx(ui.serif, tone && ui[tone], block && ui.block)}>{children}</span>;
}
