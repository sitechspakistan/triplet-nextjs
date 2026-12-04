import Image from "next/image";
import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import s from "./About.module.css";

export default function AboutStory({ title, accent, paragraphs, quote, image }) {
  return (
    <section className={cx(ui.band, ui.light)} aria-labelledby="story-title">
      <div className={cx(ui.wrap, s.storyGrid)}>
        <div>
          <h2 id="story-title" data-reveal>
            {title} <Accent>{accent}</Accent>
          </h2>
          <div className={s.storyText}>
            {paragraphs.map((text) => (
              <p key={text}>{text}</p>
            ))}
          </div>
        </div>

        <figure className={s.storyArt} data-reveal>
          <Image
            src={image.src}
            alt={image.alt}
            width={image.width}
            height={image.height}
            sizes="(max-width: 820px) 100vw, 44vw"
          />
          <figcaption>
            <Accent>“{quote}”</Accent>
          </figcaption>
        </figure>
      </div>
    </section>
  );
}
