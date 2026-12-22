import Image from "next/image";
import VimeoLoop from "@/components/classic/VimeoLoop";
import { cx } from "@/lib/cx";
import s from "./BrandPartner.module.css";

/** Hero picture: our logo, type and colours on one board with the showreel and stills from client work. */
export default function BrandBoard({ video }) {
  return (
    <div className={s.boardGrid}>
      <div className={cx(s.cell, s.logoCell)}>
        <Image src="/images/home/logo-dark.png" alt="Creative Triplet logo" width={372} height={180} priority />
      </div>
      <div className={cx(s.cell, s.typeCell)} aria-hidden="true">
        Aa
      </div>
      <VimeoLoop
        video={video}
        title={video.title}
        sizes="(max-width: 900px) 100vw, 45vw"
        className={cx(s.cell, s.filmCell)}
      />
      <div className={cx(s.cell, s.artCell)}>
        <Image
          src="/images/option-2/projects/physics-for-food.jpg"
          alt="Illustrated farmer from our Physics for Food video"
          fill
          sizes="(max-width: 900px) 66vw, 30vw"
        />
      </div>
      <div className={cx(s.cell, s.appCell)}>
        <Image
          src="/images/work/youtube/LDTuwR7oIbI.jpg"
          alt="Zeil job app on a phone, from our product video"
          fill
          sizes="(max-width: 900px) 100vw, 40vw"
        />
      </div>
      <div className={cx(s.cell, s.colourCell)} aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}
