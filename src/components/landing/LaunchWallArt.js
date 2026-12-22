import Image from "next/image";
import Icon from "@/components/service/Icon";
import { cx } from "@/lib/cx";
import s from "./LaunchWallArt.module.css";

// Drawings for the tiles of LaunchWall that have no video or picture of their
// own. They show the format, not client work, and are hidden from screen readers
// (the tile's caption says what it is). Everything is sized in em from each
// scene's font size, which follows the size of the tile.

const CLIPS = ["LDTuwR7oIbI", "T_GyUvOmwEM", "0pgHU513eBA"];

function Clips() {
  return (
    <div className={cx(s.scene, s.clips)} aria-hidden="true">
      {CLIPS.map((id) => (
        <div key={id} className={s.clip}>
          <Image src={`/images/work/youtube/${id}.jpg`} alt="" fill sizes="480px" />
          <span className={s.clipBar} />
          <span className={s.clipText}>
            <i />
            <i />
          </span>
        </div>
      ))}
    </div>
  );
}

function Sheet() {
  return (
    <div className={cx(s.scene, s.sheetScene)} aria-hidden="true">
      <div className={s.sheet}>
        <span className={s.sheetTop} />
        <b>Why teams switch to you</b>
        <i />
        <i />
        <span className={s.sheetRow}>
          <u />
          <u />
          <u />
        </span>
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

const SLIDES = [
  "Your blog post",
  "The hook",
  "The problem",
  "Why it matters",
  "The idea",
  "How it works",
  "The proof",
  "The takeaway",
  "Follow for more",
];

function Carousel() {
  // The set runs twice, so the strip loops without a jump.
  return (
    <div className={cx(s.scene, s.carousel)} aria-hidden="true">
      <div className={s.strip}>
        {[...SLIDES, ...SLIDES].map((text, i) => (
          <div key={i} className={s.slide}>
            <span>{(i % SLIDES.length) + 1}/9</span>
            <b>{text}</b>
          </div>
        ))}
      </div>
    </div>
  );
}

function Page() {
  return (
    <div className={cx(s.scene, s.pageScene)} aria-hidden="true">
      <div className={s.browser}>
        <div className={s.browserBar}>
          <i />
          <i />
          <i />
          <span>yourbrand.com/launch</span>
        </div>
        <div className={s.view}>
          <div className={s.site}>
            <div className={s.siteHero}>
              <b>Launch day starts here.</b>
              <span>One clear promise, above the fold.</span>
              <em>Get started</em>
            </div>
            <div className={s.siteShot}>
              <u />
              <u />
              <u />
              <u />
              <u />
            </div>
            <div className={s.siteCards}>
              <span>
                <Icon name="spark" tone="coral" />
              </span>
              <span>
                <Icon name="chart" tone="teal" />
              </span>
              <span>
                <Icon name="shield" tone="orange" />
              </span>
            </div>
            <div className={s.siteEnd}>
              <b>Ready when you are.</b>
              <em>Book a demo</em>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function App() {
  return (
    <div className={cx(s.scene, s.appScene)} aria-hidden="true">
      <div className={s.phone}>
        <div className={s.appStep}>
          <b>Connect your tools</b>
          <span className={s.appRow} />
          <span className={s.appRow} />
          <span className={s.appRow} />
          <em>Connect</em>
        </div>
        <div className={s.appStep}>
          <b>See it come together</b>
          <span className={s.appChart}>
            <u />
            <u />
            <u />
            <u />
            <u />
          </span>
          <em>Next</em>
        </div>
        <div className={cx(s.appStep, s.appWin)}>
          <svg viewBox="0 0 48 48">
            <path d="M13 25l8 8 15-17" />
          </svg>
          <b>First win, done.</b>
        </div>
      </div>
    </div>
  );
}

function Story() {
  return (
    <div className={cx(s.scene, s.story)} aria-hidden="true">
      <b>$130M</b>
      <span>BillionToOne, Series D</span>
    </div>
  );
}

function Ads() {
  return (
    <div className={cx(s.scene, s.ads)} aria-hidden="true">
      {["square", "portrait", "wide"].map((size) => (
        <div key={size} className={cx(s.ad, s[size])}>
          <div className={s.before}>
            <b>Before</b>
          </div>
          <div className={s.after}>
            <b>After</b>
          </div>
        </div>
      ))}
    </div>
  );
}

function Deck() {
  return (
    <div className={cx(s.scene, s.deck)} aria-hidden="true">
      <div className={cx(s.page16, s.deckLeft)}>
        <b>The problem</b>
        <i />
        <i />
        <i />
      </div>
      <div className={cx(s.page16, s.deckRight)}>
        <b>The ask</b>
        <span className={s.pie} />
      </div>
      <div className={s.page16}>
        <b>Traction</b>
        <span className={s.bars}>
          <u />
          <u />
          <u />
          <u />
          <u />
          <u />
        </span>
      </div>
    </div>
  );
}

function Kit() {
  return (
    <div className={s.kit} aria-hidden="true">
      <div className={s.kitMark}>
        <Image src="/images/logo-square.png" alt="" width={96} height={96} />
      </div>
      <div className={s.kitIcons}>
        {["bulb", "chart", "megaphone", "phone"].map((name) => (
          <Icon key={name} name={name} tone="orange" />
        ))}
      </div>
      <div className={s.kitType}>Aa</div>
      <div className={s.kitColours}>
        <i />
        <i />
        <i />
        <i />
      </div>
    </div>
  );
}

const ART = {
  clips: Clips,
  sheet: Sheet,
  carousel: Carousel,
  page: Page,
  app: App,
  story: Story,
  ads: Ads,
  deck: Deck,
  kit: Kit,
};

export default ART;
