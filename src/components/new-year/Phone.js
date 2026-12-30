import { cx } from "@/lib/cx";
import s from "./Phone.module.css";

/**
 * A phone showing the 9:16 video in `children`. The strips above and below it take the colors
 * of the video's own edges, so the scene seems to fill the screen. `white` makes the phone white.
 */
export default function Phone({ look, white = false, children }) {
  const [top, bottom] = look.edges;
  return (
    <div className={s.phone}>
      <div className={cx(s.body, white && s.white)}>
        <div className={s.screen} style={{ "--top": top, "--bottom": bottom }}>
          <span className={s.camera} />
          <div className={s.view}>{children}</div>
          <span className={s.home} />
        </div>
      </div>
    </div>
  );
}
