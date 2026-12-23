// Server-only: Christmas Gift videos in Vercel Blob. Connecting a Blob store to the
// project in the Vercel dashboard adds the settings this needs; there are no keys to copy.
import { head } from "@vercel/blob";

const FOLDER = "christmas-gift/";

export const VIDEO_TYPE = "video/mp4";
export const MAX_VIDEO_BYTES = 30e6;

/** Whether a store is connected. Without one, a smaller video is attached to the email. */
export const storageReady = () => Boolean(process.env.BLOB_STORE_ID || process.env.BLOB_READ_WRITE_TOKEN);

/** The only names the browser may upload to, e.g. "christmas-gift/acme.mp4". */
export const isVideoPath = (path) => /^christmas-gift\/[a-z0-9-]{1,60}\.mp4$/.test(path);

/** Checks that `url` is a video in our own store and returns it: { url, downloadUrl, … }. */
export async function findVideo(url) {
  // Throws when the file isn't in our store.
  const file = await head(url);
  if (!file.pathname.startsWith(FOLDER) || file.contentType !== VIDEO_TYPE) {
    throw new Error("The uploaded file is not a Christmas Gift video.");
  }
  return file;
}
