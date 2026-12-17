import Image from "next/image";
import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./Landing.module.css";

/** A short client story with a still from each film, linking to the full case study. */
export default function StudyFilms({ title, accent, text, films, cta }) {
  return (
    <section className={cx(ui.band, s.raised)} aria-labelledby="study-title">
      <div className={cx(ui.wrap, s.study)}>
        <div className={s.studyCopy}>
          <h2 id="study-title" data-reveal>
            {title}{" "}
            <Accent tone="orange" block>
              {accent}
            </Accent>
          </h2>
          <p>{text}</p>
          <Button href={cta.href}>{cta.label}</Button>
        </div>
        <ul className={s.films}>
          {films.map(({ name, text: job, image }) => (
            <li key={name} data-reveal>
              <div className={s.still}>
                <Image
                  src={image}
                  alt={`Still from the Schoox ${name} video`}
                  fill
                  sizes="(max-width: 900px) 40vw, 22vw"
                />
              </div>
              <div>
                <h3>{name}</h3>
                <p>{job}</p>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
