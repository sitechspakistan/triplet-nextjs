import Image from "next/image";
import { BACKERS } from "@/data/home";
import s from "./BackersMarquee.module.css";

const LOGO_HEIGHT = 26;

function LogoSet({ hidden = false }) {
  return BACKERS.map(({ name, src, width, height }) => (
    <Image
      key={name}
      src={src}
      alt={hidden ? "" : name}
      width={Math.round((LOGO_HEIGHT * width) / height)}
      height={LOGO_HEIGHT}
    />
  ));
}

/** Infinite CSS marquee; the logo set is rendered twice for a seamless loop. */
export default function BackersMarquee() {
  return (
    <div className={s.backers}>
      <span className={s.label}>Our clients are backed by</span>
      <div className={s.viewport}>
        <div className={s.track}>
          <LogoSet />
          <LogoSet hidden />
        </div>
      </div>
    </div>
  );
}
