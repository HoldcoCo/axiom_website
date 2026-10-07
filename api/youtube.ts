import type { VercelRequest, VercelResponse } from "@vercel/node";
import { fetchYouTubeVideos } from "../server/youtubeFeed.js";

/**
 * Vercel serverless entry returning the channel's latest videos as JSON.
 * The YouTube RSS feed has no CORS headers, so the browser can't read it directly.
 * Responses are cached at the edge for an hour.
 */
export default async function handler(
  req: VercelRequest,
  res: VercelResponse,
): Promise<void> {
  if (req.method !== "GET") {
    res.status(405).json({ error: "Method not allowed" });
    return;
  }

  try {
    const videos = await fetchYouTubeVideos();
    res.setHeader(
      "Cache-Control",
      "public, s-maxage=3600, stale-while-revalidate=86400",
    );
    res.status(200).json({ videos });
  } catch (error: unknown) {
    const detail =
      error instanceof Error ? error.message : "Unknown server error";
    console.error("[api/youtube] Failed to load videos:", detail);
    res.status(502).json({ videos: [], error: "Unable to load videos" });
  }
}
