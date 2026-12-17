import Image from "next/image";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./ClientLogos.module.css";

// Every logo covers about the same area (in px²), so wide wordmarks and tall
// emblems look equally big. TILE is the tile width those sizes are based on.
const AREA = 4200;
const TILE = 230;

/** Client logos in full colour on a light band: one white panel split by hairlines. */
export default function ClientLogos({ title, accent, text, logos }) {
  return (
    <section className={cx(ui.band, ui.light)} aria-labelledby="clients-title">
      <div className={ui.wrap}>
        <div className={s.head}>
          <h2 id="clients-title" data-reveal>
            {title}{" "}
            <Accent tone="red" block>
              {accent}
            </Accent>
          </h2>
          <p>{text}</p>
        </div>

        <ul className={s.logos} data-reveal>
          {logos.map(({ name, src, width, height }) => {
            const shown = Math.round(Math.sqrt((AREA * width) / height));
            return (
              <li key={name}>
                <Image
                  src={src}
                  alt={name}
                  width={shown}
                  height={Math.round((shown * height) / width)}
                  style={{ width: `${Math.round((shown / TILE) * 100)}%`, maxWidth: shown }}
                />
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
