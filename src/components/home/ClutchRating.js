import Image from "next/image";
import Accent from "@/components/ui/Accent";
import { CLUTCH_BADGES } from "@/data/home";
import { cx } from "@/lib/cx";
import Stars from "@/components/service/Stars";
import s from "./Reviews.module.css";

/** "Rated 5.0 on Clutch." with the stars and award badges. `as` sets the heading level. */
export default function ClutchRating({ as: Heading = "h2", tone = "red", className }) {
  return (
    <div className={cx(s.rating, className)}>
      <Heading data-reveal>
        Rated 5.0 <Accent tone={tone}>on Clutch.</Accent>
      </Heading>
      <Stars size={30} reveal className={s.stars} />
      <div className={s.badges}>
        {CLUTCH_BADGES.map(({ alt, src, width, height }) => (
          <Image key={src} src={src} alt={alt} width={Math.round((92 * width) / height)} height={92} data-reveal />
        ))}
      </div>
    </div>
  );
}
