import VideoMaker from "@/components/new-year/VideoMaker";
import page, { LOOKS } from "@/data/new-year";
import { storageReady } from "@/lib/video-storage";
import { NO_INDEX, pageMetadata } from "@/lib/seo";

const { create } = page;

// The tool behind /new-year. Left out of the site navigation, sitemap.xml and search results.
export const metadata = {
  ...pageMetadata({ ...create.seo, path: page.createPath, image: "/new-year/share.jpg" }),
  robots: NO_INDEX,
};

export default async function CreateNewYearPage({ searchParams }) {
  // /new-year links here with ?look=… for each look.
  const { look } = await searchParams;
  return (
    <VideoMaker
      title={create.title}
      lead={create.lead}
      storage={storageReady()}
      initialLook={LOOKS.find(({ id }) => id === look)?.id}
    />
  );
}
