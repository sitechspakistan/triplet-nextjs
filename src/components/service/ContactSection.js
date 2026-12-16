import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import VimeoLoop from "@/components/classic/VimeoLoop";
import SocialIcons from "@/components/site/SocialIcons";
import ContactForm from "./ContactForm";
import s from "./Contact.module.css";

export default function ContactSection({ title = "Let's make your", accent, text, brief, service, video }) {
  return (
    <section id="contact" className={cx(ui.band, s.section)} aria-labelledby="contact-title">
      <div className={cx(ui.wrap, s.grid)}>
        <div>
          <h2 id="contact-title" data-reveal>
            {title} <Accent tone="orange">{accent}</Accent>
          </h2>
          <p className={s.text}>{text}</p>
          {/* A looping video when given, otherwise the social links. */}
          {video ? (
            <VimeoLoop video={video} title={video.title} sizes="(max-width: 900px) 100vw, 45vw" className={s.video} />
          ) : (
            <>
              <p className={s.followLabel}>Follow our work</p>
              <SocialIcons />
            </>
          )}
        </div>
        <ContactForm service={service} brief={brief} />
      </div>
    </section>
  );
}
