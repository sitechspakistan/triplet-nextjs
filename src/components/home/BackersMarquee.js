import Image from "next/image";
import { BACKERS } from "@/data/home";
import { cx } from "@/lib/cx";
import s from "./BackersMarquee.module.css";

const LOGO_HEIGHT = 26;

function LogoSet({ logos, hidden = false }) {
  return logos.map(({ name, src, width, height, color }) =>
    color ? (
      <span
        key={name}
        role={hidden ? undefined : "img"}
        aria-label={hidden ? undefined : name}
        aria-hidden={hidden || undefined}
        className={s.tinted}
        style={{ "--logo": `url(${src})`, "--color": color, width: Math.round((LOGO_HEIGHT * width) / height) }}
      />
    ) : (
      <Image
        key={name}
        src={src}
        alt={hidden ? "" : name}
        width={Math.round((LOGO_HEIGHT * width) / height)}
        height={LOGO_HEIGHT}
      />
    )
  );
}

/**
 * Infinite CSS marquee; the logo set is rendered twice for a seamless loop.
 * Logos with a `color` are shown in that colour at full strength.
 */
export default function BackersMarquee({ logos = BACKERS }) {
  const colored = logos.some((l) => l.color);
  return (
    <div className={s.backers}>
      <span className={s.label}>Our clients are backed by</span>
      <div className={s.viewport}>
        <div className={cx(s.track, colored && s.colored)}>
          <LogoSet logos={logos} />
          <LogoSet logos={logos} hidden />
        </div>
      </div>
    </div>
  );
}
