// The browser uploads its video straight to our storage; see lib/video-upload.js.
import { CAMPAIGN } from "@/data/christmas-gift";
import { openUpload } from "@/lib/video-upload";

export const runtime = "nodejs";

export const POST = (request) => openUpload(request, CAMPAIGN);
