import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import QuoteButton from "@/components/site/QuoteButton";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import { CONTACT } from "@/data/home";
import s from "./ClosingCta.module.css";

export default function ClosingCta() {
  return (
    <section className={cx(ui.band, s.cta)}>
      <div className={ui.wrap}>
        <h2 data-reveal>
          Got a product that&apos;s hard to explain? <Accent tone="orange">Let&apos;s animate it.</Accent>
        </h2>
        <div className={cx(ui.btnRow, s.actions)}>
          <QuoteButton variant="hot">Get a quote</QuoteButton>
          <Button href="/book-a-meeting">Book a meeting</Button>
        </div>
        <p className={s.contact}>
          <a href={CONTACT.phoneHref}>{CONTACT.phone}</a> · <a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a>
        </p>
      </div>
    </section>
  );
}
