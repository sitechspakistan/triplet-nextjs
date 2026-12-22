import { notFound } from "next/navigation";
import s from "@/components/christmas-gift/ChristmasGift.module.css";
import Workshop from "@/components/christmas-gift/Workshop";
import ui from "@/components/ui/ui.module.css";
import { NO_INDEX } from "@/lib/seo";

// Our own page, opened from the lead email: remakes a visitor's video in full
// quality. It needs the SANTA_KEY from the environment settings in its address.
export const metadata = { title: "Christmas Gift workshop", robots: NO_INDEX, referrer: "no-referrer" };

export default async function WorkshopPage({ searchParams }) {
  const { key } = await searchParams;
  const secret = process.env.SANTA_KEY?.trim();
  if (!secret || key !== secret) notFound();

  return (
    <section className={s.hero}>
      <div className={ui.wrap}>
        <div className={s.intro}>
          <h1>Christmas Gift workshop</h1>
          <p className={s.lead}>
            The visitor&rsquo;s details are filled in. If their email has a logo attached, add it. Then download the
            video.
          </p>
        </div>
        <Workshop />
      </div>
    </section>
  );
}
