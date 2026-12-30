import { notFound } from "next/navigation";
import VideoMaker from "@/components/new-year/VideoMaker";
import { LOOKS } from "@/data/new-year";
import { NO_INDEX } from "@/lib/seo";

// Our own page, opened from the lead email when a visitor's video is missing: the same tool
// with downloads and no limit. It needs the SANTA_KEY from the environment settings.
export const metadata = { title: "New Year video workshop", robots: NO_INDEX, referrer: "no-referrer" };

export default async function WorkshopPage({ searchParams }) {
  const { key, look } = await searchParams;
  const secret = process.env.SANTA_KEY?.trim();
  if (!secret || key !== secret) notFound();
  return (
    <VideoMaker
      workshop
      title="New Year video workshop"
      lead="Add the logo from the lead email and repeat the choices listed there. Then download the video and send it."
      initialLook={LOOKS.find(({ id }) => id === look)?.id}
    />
  );
}
