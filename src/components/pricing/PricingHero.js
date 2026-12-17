import Accent from "@/components/ui/Accent";
import Button from "@/components/ui/Button";
import BackersMarquee from "@/components/home/BackersMarquee";
import ui from "@/components/ui/ui.module.css";
import { cx } from "@/lib/cx";
import VideoStack from "./VideoStack";
import s from "./Pricing.module.css";

const STAR = "M12 2l3 6.9 7.5.7-5.7 5 1.7 7.4L12 18.3 5.5 22l1.7-7.4-5.7-5 7.5-.7z";

/** Headline offer on the left, a looping reel of our videos on the right, and the backers marquee underneath. */
export default function PricingHero({ tag, title, accent, lead, videos }) {
  return (
    <section className={s.hero} aria-labelledby="pricing-title">
      <div className={ui.wrap}>
        <div className={s.heroGrid}>
          <div className={s.heroCopy}>
            <p className={ui.tag}>{tag}</p>
            <h1 id="pricing-title">
              {title}{" "}
              <Accent tone="orange" block>
                {accent}
              </Accent>
            </h1>
            <p className={cx(ui.lead, s.heroLead)}>{lead}</p>
            <div className={ui.btnRow}>
              <Button href="/book-a-meeting" variant="hot">
                Get my video started
              </Button>
              <Button href="#plans">See the plans</Button>
            </div>
            <p className={s.proof}>
              <span className={s.stars} aria-hidden="true">
                {Array.from({ length: 5 }, (_, i) => (
                  <svg key={i} viewBox="0 0 24 24">
                    <path d={STAR} />
                  </svg>
                ))}
              </span>
              <span>
                <b>5.0</b> on Clutch · <b>$850M+</b> raised by our clients
              </span>
            </p>
          </div>

          <VideoStack videos={videos} label="Examples of our explainer videos" />
        </div>

        <div className={s.backers}>
          <BackersMarquee />
        </div>
      </div>
    </section>
  );
}
