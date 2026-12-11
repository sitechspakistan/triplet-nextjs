import ui from "./ui.module.css";

/**
 * Button label that rolls on hover: the text drifts up and fades out while a
 * copy rises in from below. Place it directly inside a <button> or <a>. The
 * copy is drawn by CSS from data-label, so screen readers and search engines
 * only see the text once.
 */
export default function FlipText({ children }) {
  return (
    <span className={ui.flip} data-label={children}>
      <span className={ui.flipText}>{children}</span>
    </span>
  );
}
