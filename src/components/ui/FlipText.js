import ui from "./ui.module.css";

/**
 * Button label that flips on hover: the text turns up and away while a copy
 * turns in from below. Place it directly inside a <button> or <a>. The copy is
 * drawn by CSS from data-label, so screen readers and search engines only see
 * the text once.
 */
export default function FlipText({ children }) {
  return (
    <span className={ui.flip}>
      <span className={ui.flipText} data-label={children}>
        {children}
      </span>
    </span>
  );
}
