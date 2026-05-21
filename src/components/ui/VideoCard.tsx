import Image from "next/image";
import { Video } from "@/lib/types";
import { getYoutubeThumbnail, getYoutubeEmbedUrl } from "@/lib/api";

interface Props {
  video: Video;
  compact?: boolean;
}

export default function VideoCard({ video, compact = false }: Props) {
  const { snippet } = video;
  const videoId = snippet.resourceId?.videoId ?? video.id ?? "";
  const thumb =
    snippet.thumbnails?.medium?.url ||
    snippet.thumbnails?.high?.url ||
    getYoutubeThumbnail(videoId, "mq");
  const title =
    snippet.title.length > 55 ? snippet.title.slice(0, 55) + "…" : snippet.title;
  const embedUrl = getYoutubeEmbedUrl(videoId);

  return (
    <div className={`group bg-[#1c1c1c] rounded-xl overflow-hidden ${compact ? "w-56 sm:w-64" : "w-full"} shrink-0 transition-transform duration-300 hover:-translate-y-1`}>
      {/* Thumbnail */}
      <div className="relative aspect-video bg-black">
        {thumb ? (
          <Image
            src={thumb}
            alt={snippet.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 224px, 320px"
          />
        ) : (
          <div className="absolute inset-0 bg-[#252525] flex items-center justify-center">
            <svg className="w-10 h-10 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        )}

        {/* Play overlay */}
        <a
          href={embedUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 bg-black/50"
          aria-label={`Play ${snippet.title}`}
        >
          <div className="w-14 h-14 rounded-full bg-[#E50914] flex items-center justify-center shadow-2xl shadow-red-900/50 scale-90 group-hover:scale-100 transition-transform duration-200">
            <svg className="w-6 h-6 text-white ml-1" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
          </div>
        </a>

        {/* Duration badge placeholder */}
        <div className="absolute bottom-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity">
          <span className="text-[10px] bg-black/80 text-white px-1.5 py-0.5 rounded font-mono">YT</span>
        </div>
      </div>

      {/* Info */}
      <div className="p-3 sm:p-3.5">
        <p className="text-gray-200 text-sm font-medium leading-snug">{title}</p>
        {snippet.publishedAt && (
          <p className="text-gray-600 text-xs mt-1.5">
            {new Date(snippet.publishedAt).toLocaleDateString("en-IN", {
              year: "numeric",
              month: "short",
              day: "numeric",
            })}
          </p>
        )}
      </div>
    </div>
  );
}
