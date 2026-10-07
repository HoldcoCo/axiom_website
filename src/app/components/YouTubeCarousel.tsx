import { useEffect, useState } from "react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "./ui/carousel";

const CHANNEL_URL =
  "https://www.youtube.com/channel/UCl1BgTJ2ltKeKXrdgYqZiqw";

interface YouTubeVideo {
  id: string;
  title: string;
  link: string;
  thumbnail: string;
  published: string;
  views: number;
}

function formatViews(views: number): string {
  if (views >= 1_000_000) return `${(views / 1_000_000).toFixed(1)}M views`;
  if (views >= 1_000) return `${(views / 1_000).toFixed(1)}k views`;
  return `${views} views`;
}

function formatDate(iso: string): string {
  const date = new Date(iso);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

function VideoCard({ video }: { video: YouTubeVideo }) {
  return (
    <a
      href={video.link}
      target="_blank"
      rel="noopener noreferrer"
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-gray-700 dark:bg-gray-800"
    >
      <div className="relative aspect-video overflow-hidden bg-gray-100 dark:bg-gray-700">
        <img
          src={video.thumbnail}
          alt={video.title}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
          loading="lazy"
          decoding="async"
        />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-red-600 shadow-lg transition-transform duration-300 group-hover:scale-110">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="white"
              className="ml-0.5 h-7 w-7"
            >
              <path d="M8 5v14l11-7z" />
            </svg>
          </div>
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5">
        <h3 className="mb-2 line-clamp-2 font-semibold leading-snug text-gray-900 dark:text-white">
          {video.title}
        </h3>
        <div className="mt-auto flex items-center text-sm text-gray-600 dark:text-gray-400">
          <span>{formatViews(video.views)}</span>
          <span className="mx-2">•</span>
          <span>{formatDate(video.published)}</span>
        </div>
      </div>
    </a>
  );
}

export function YouTubeCarousel() {
  const [videos, setVideos] = useState<YouTubeVideo[]>([]);

  useEffect(() => {
    let cancelled = false;

    fetch("/api/youtube")
      .then((res) => (res.ok ? res.json() : { videos: [] }))
      .then((data: { videos?: YouTubeVideo[] }) => {
        if (!cancelled) setVideos(data.videos ?? []);
      })
      .catch(() => {
        if (!cancelled) setVideos([]);
      });

    return () => {
      cancelled = true;
    };
  }, []);

  // Hide the whole section until there is something to show.
  if (videos.length === 0) return null;

  return (
    <section className="py-20 bg-white dark:bg-gray-900 transition-colors duration-300">
      <div className="max-w-6xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-light text-gray-900 dark:text-white mb-4">
            Watch{" "}
            <span className="font-semibold italic text-[#0b4881] dark:text-blue-400">
              Axiom in action
            </span>
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Latest videos from our YouTube channel
          </p>
        </div>

        <Carousel opts={{ align: "start", loop: videos.length > 3 }}>
          <CarouselContent>
            {videos.map((video) => (
              <CarouselItem
                key={video.id}
                className="basis-full sm:basis-1/2 lg:basis-1/3"
              >
                <VideoCard video={video} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="hidden md:flex" />
          <CarouselNext className="hidden md:flex" />
        </Carousel>

        <div className="mt-10 text-center">
          <a
            href={CHANNEL_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 font-medium text-[#0b4881] hover:underline dark:text-blue-400"
          >
            View all videos on YouTube →
          </a>
        </div>
      </div>
    </section>
  );
}
