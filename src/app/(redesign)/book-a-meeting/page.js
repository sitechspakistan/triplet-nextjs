import Accent from "@/components/ui/Accent";
import ui from "@/components/ui/ui.module.css";
import CalendlyEmbed from "@/components/booking/CalendlyEmbed";
import { cx } from "@/lib/cx";
import s from "@/components/booking/Booking.module.css";
import { JsonLd, pageSchema } from "@/lib/schema";
import { pageMetadata } from "@/lib/seo";

const PATH = "/book-a-meeting";
const seo = {
  title: "Book a Free Video Consultation | Creative Triplet",
  description:
    "Pick a time for a free call with Creative Triplet. We'll talk through your product, your audience and the video that will explain it best.",
};

export const metadata = pageMetadata({ ...seo, path: PATH });

export default function BookAMeetingPage() {
  return (
    <section className={cx(ui.band, s.booking)} aria-labelledby="booking-title">
      <JsonLd
        data={pageSchema({ ...seo, path: PATH, type: "ContactPage", crumbs: [{ name: "Book a meeting", path: PATH }] })}
      />
      <div className={ui.wrap}>
        <header className={s.head}>
          <h1 id="booking-title">
            Book a meeting <Accent tone="orange">with our team.</Accent>
          </h1>
          <p className={ui.lead}>
            Pick a time that suits you. We&apos;ll talk through your product, who needs to understand it, and the video
            that will get them there.
          </p>
        </header>
        <CalendlyEmbed url="https://calendly.com/creativetriplet" />
      </div>
    </section>
  );
}
