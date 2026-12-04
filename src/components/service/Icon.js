// Line icons drawn on a 64×64 grid. Strokes marked `data-draw` can be drawn in
// with DrawSVG; filled dots are left alone.

export const TONES = {
  teal: "#00B5BC",
  coral: "#F15B42",
  orange: "#F99E1C",
  navy: "#28245F",
};

const R = { fill: "none", strokeLinecap: "round", strokeLinejoin: "round", "data-draw": "" };

const ICONS = {
  person: (
    <>
      <circle {...R} cx="32" cy="20" r="11" />
      <path {...R} d="M12,56 C12,40 52,40 52,56" />
    </>
  ),
  screen: (
    <>
      <rect {...R} x="8" y="10" width="48" height="32" rx="5" />
      <path {...R} d="M20,54 L44,54" />
    </>
  ),
  growth: (
    <>
      <path {...R} d="M8,50 L24,32 L36,42 L56,16" />
      <path {...R} d="M42,14 L56,14 L56,28" />
    </>
  ),
  motion: (
    <>
      <circle {...R} cx="40" cy="32" r="14" />
      <path {...R} d="M6,22 L18,22 M4,32 L16,32 M6,42 L18,42" />
    </>
  ),
  book: (
    <>
      <path {...R} d="M8,14 L32,22 L56,14 L56,50 L32,58 L8,50 Z" />
      <path {...R} d="M32,22 L32,58" />
    </>
  ),
  atom: (
    <g strokeWidth="6">
      <ellipse {...R} cx="32" cy="32" rx="26" ry="10" />
      <ellipse {...R} cx="32" cy="32" rx="26" ry="10" transform="rotate(60 32 32)" />
      <ellipse {...R} cx="32" cy="32" rx="26" ry="10" transform="rotate(120 32 32)" />
    </g>
  ),
  phone: (
    <>
      <rect {...R} x="17" y="5" width="30" height="54" rx="7" />
      <path {...R} d="M28,48 L36,48" />
    </>
  ),
  spark: (
    <>
      <path {...R} d="M32,6 L32,20 M32,44 L32,58 M6,32 L20,32 M44,32 L58,32" />
      <path {...R} d="M14,14 L22,22 M42,42 L50,50 M50,14 L42,22 M22,42 L14,50" />
    </>
  ),
  cube: (
    <>
      <path {...R} d="M32,6 L56,18 L56,46 L32,58 L8,46 L8,18 Z" />
      <path {...R} d="M8,18 L32,30 L56,18 M32,30 L32,58" />
    </>
  ),
  chart: (
    <>
      <path {...R} d="M6,56 L58,56" />
      <path {...R} d="M16,46 L16,32 M32,46 L32,14 M48,46 L48,26" />
    </>
  ),
  shield: (
    <>
      <path {...R} d="M32,6 L54,14 L54,32 C54,46 44,54 32,58 C20,54 10,46 10,32 L10,14 Z" />
      <path {...R} d="M22,32 L30,40 L43,24" />
    </>
  ),
  clock: (
    <>
      <circle {...R} cx="32" cy="32" r="24" />
      <path {...R} d="M32,18 L32,32 L42,38" />
    </>
  ),
  cap: (
    <>
      <path {...R} d="M4,24 L32,12 L60,24 L32,36 Z" />
      <path {...R} d="M16,30 L16,44 C24,52 40,52 48,44 L48,30" />
    </>
  ),
  megaphone: (
    <>
      <path {...R} d="M8,26 L8,40 L20,40 L46,54 L46,12 L20,26 Z" />
      <path {...R} d="M56,26 L56,40" />
    </>
  ),
  target: (
    <>
      <circle {...R} cx="32" cy="32" r="22" />
      <circle cx="32" cy="32" r="7" fill="currentColor" stroke="none" />
    </>
  ),
  smile: (
    <>
      <path {...R} d="M9,42 C9,20 55,20 55,42" />
      <circle cx="32" cy="48" r="7" fill="currentColor" stroke="none" />
    </>
  ),
  frame: <rect {...R} x="9" y="15" width="46" height="35" rx="6" />,
  check: <path {...R} d="M12,32 L26,46 L52,18" />,
  bulb: (
    <>
      <circle {...R} cx="32" cy="27" r="16" />
      <path {...R} d="M25,54 L39,54" />
    </>
  ),
  lines: <path {...R} d="M12,15 L52,15 M12,30 L45,30 M12,45 L36,45" />,
  boards: (
    <g strokeWidth="5">
      <rect {...R} x="6" y="12" width="22" height="17" rx="3" />
      <rect {...R} x="36" y="12" width="22" height="17" rx="3" />
      <rect {...R} x="6" y="36" width="22" height="17" rx="3" />
      <rect {...R} x="36" y="36" width="22" height="17" rx="3" />
    </g>
  ),
  play: <path {...R} d="M21,13 L51,32 L21,51 Z" />,
};

/** Decorative icon; colour comes from `tone` via currentColor. */
export default function Icon({ name, tone = "teal", className }) {
  return (
    <svg
      className={className}
      viewBox="0 0 64 64"
      stroke="currentColor"
      strokeWidth="7"
      style={{ color: TONES[tone] }}
      aria-hidden="true"
    >
      {ICONS[name]}
    </svg>
  );
}
