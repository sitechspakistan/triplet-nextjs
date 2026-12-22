// Christmas Gift: lets the browser upload one video straight to Vercel Blob, so it
// never passes through our server. The details follow in a second request, to
// /api/christmas-gift.
import { issueSignedToken } from "@vercel/blob";
import { handleUploadPresigned } from "@vercel/blob/client";
import { cookies } from "next/headers";
import { LIMIT_COOKIE } from "@/data/christmas-gift";
import { MAX_VIDEO_BYTES, VIDEO_TYPE, isVideoPath, storageReady } from "@/lib/video-storage";

export const runtime = "nodejs";

const VALID_FOR = 15 * 60_000;

const fail = (error, status) => Response.json({ success: false, error }, { status });

export async function POST(request) {
  if ((await cookies()).has(LIMIT_COOKIE)) return fail("You've already used your free video.", 429);
  if (!storageReady()) return fail("Video storage is not connected.", 503);

  try {
    const answer = await handleUploadPresigned({
      request,
      body: await request.json(),
      // Only checks "upload finished" calls, which we don't use, but it can't be empty.
      webhookPublicKey: process.env.BLOB_WEBHOOK_PUBLIC_KEY || "not-used",
      getSignedToken: async (pathname) => {
        if (!isVideoPath(pathname)) throw new Error("Unexpected file name.");
        const rules = {
          allowedContentTypes: [VIDEO_TYPE],
          maximumSizeInBytes: MAX_VIDEO_BYTES,
          validUntil: Date.now() + VALID_FOR,
        };
        return {
          token: await issueSignedToken({ pathname, operations: ["put"], ...rules }),
          // The random ending keeps names unique and links impossible to guess.
          urlOptions: { ...rules, addRandomSuffix: true },
        };
      },
    });
    return Response.json(answer);
  } catch (error) {
    console.error("[christmas-gift] Could not open an upload:", error);
    return fail("The upload could not be started.", 400);
  }
}
