/**
 * Fetches the latest videos of a YouTube channel from its public RSS feed.
 * No API key required; the feed returns the 15 most recent uploads.
 */

export const YOUTUBE_CHANNEL_ID = "UCl1BgTJ2ltKeKXrdgYqZiqw";

export interface YouTubeVideo {
  id: string;
  title: string;
  link: string;
  thumbnail: string;
  published: string;
  views: number;
}

function decodeXmlEntities(value: string): string {
  return value
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/&quot;/g, '"')
    .replace(/&#39;|&apos;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
}

function matchTag(entry: string, pattern: RegExp): string {
  const match = entry.match(pattern);
  return match ? decodeXmlEntities(match[1].trim()) : "";
}

export async function fetchYouTubeVideos(
  limit = 10,
  channelId = YOUTUBE_CHANNEL_ID,
): Promise<YouTubeVideo[]> {
  const url = `https://www.youtube.com/feeds/videos.xml?channel_id=${channelId}`;
  const response = await fetch(url);

  if (!response.ok) {
    throw new Error(
      `Failed to fetch YouTube feed: ${response.status} ${response.statusText}`,
    );
  }

  const xml = await response.text();
  const entries = xml.match(/<entry>[\s\S]*?<\/entry>/g) ?? [];

  return entries.slice(0, limit).map((entry) => {
    const id = matchTag(entry, /<yt:videoId>(.*?)<\/yt:videoId>/);
    return {
      id,
      title: matchTag(entry, /<title>([\s\S]*?)<\/title>/),
      link:
        matchTag(entry, /<link rel="alternate" href="(.*?)"/) ||
        `https://www.youtube.com/watch?v=${id}`,
      thumbnail: `https://i.ytimg.com/vi/${id}/hqdefault.jpg`,
      published: matchTag(entry, /<published>(.*?)<\/published>/),
      views: Number(matchTag(entry, /views="(\d+)"/)) || 0,
    };
  });
}
