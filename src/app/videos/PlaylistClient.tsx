"use client";

import { useEffect, useState } from "react";
import { Video } from "@/lib/types";
import { getYoutubeThumbnail, getYoutubeEmbedUrl } from "@/lib/api";
import Image from "next/image";
import Link from "next/link";

interface Props {
  playlistId: string;
  pageToken: number;
  title: string;
}

interface ApiResponse {
  videos: Video[];
  nextPage: number | null;
  prevPage: number | null;
}

export default function PlaylistClient({ playlistId, pageToken, title }: Props) {
  const [data, setData] = useState<ApiResponse | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeVideo, setActiveVideo] = useState<string | null>(null);

  useEffect(() => {
    if (!playlistId) return;
    setLoading(true);
    fetch(`/api/videos?playlistId=${playlistId}&pageToken=${pageToken}`)
      .then((r) => r.json())
      .then((d) => {
        setData(d);
        if (d.videos?.[0]?.snippet?.resourceId?.videoId) {
          setActiveVideo(d.videos[0].snippet.resourceId.videoId);
        }
      })
      .catch(() => setData({ videos: [], nextPage: null, prevPage: null }))
      .finally(() => setLoading(false));
  }, [playlistId, pageToken]);

  if (!playlistId) {
    return (
      <div className="flex flex-col items-center justify-center py-28 gap-4">
        <div className="w-16 h-16 rounded-full bg-[#1f1f1f] flex items-center justify-center">
          <svg className="w-7 h-7 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
            <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
          </svg>
        </div>
        <p className="text-gray-400 text-sm">No playlist selected.</p>
        <Link href="/programs" className="text-[#E50914] hover:text-[#f40612] text-sm font-medium transition-colors">
          Browse Programs →
        </Link>
      </div>
    );
  }

  if (loading) return <PlaylistSkeleton />;

  const videos = data?.videos ?? [];

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 sm:py-8">
      {/* Active player */}
      {activeVideo && (
        <div className="mb-6 sm:mb-8 rounded-2xl overflow-hidden bg-black shadow-2xl shadow-black/60 ring-1 ring-white/5">
          <div className="aspect-video-wrapper">
            <iframe
              src={getYoutubeEmbedUrl(activeVideo)}
              title="Now Playing"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
            />
          </div>
        </div>
      )}

      {videos.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 gap-4">
          <div className="w-16 h-16 rounded-full bg-[#1f1f1f] flex items-center justify-center">
            <svg className="w-7 h-7 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M15.182 16.318A4.486 4.486 0 0 0 12.016 15a4.486 4.486 0 0 0-3.198 1.318M21 12a9 9 0 1 1-18 0 9 9 0 0 1 18 0ZM9.75 9.75c0 .414-.168.75-.375.75S9 10.164 9 9.75 9.168 9 9.375 9s.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Zm5.625 0c0 .414-.168.75-.375.75s-.375-.336-.375-.75.168-.75.375-.75.375.336.375.75Zm-.375 0h.008v.015h-.008V9.75Z" />
            </svg>
          </div>
          <p className="text-gray-400 text-sm">No videos found in this playlist.</p>
        </div>
      ) : (
        <>
          {/* Video grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
            {videos.map((video, i) => {
              const videoId = video.snippet.resourceId?.videoId ?? "";
              const thumb =
                video.snippet.thumbnails?.medium?.url ||
                video.snippet.thumbnails?.high?.url ||
                getYoutubeThumbnail(videoId, "mq");
              const isActive = videoId === activeVideo;

              return (
                <button
                  key={i}
                  onClick={() => setActiveVideo(videoId)}
                  className={`group text-left rounded-xl overflow-hidden border transition-all duration-200 ${
                    isActive
                      ? "border-[#E50914] shadow-lg shadow-red-900/30 scale-[1.01]"
                      : "border-white/[0.07] hover:border-[#E50914]/50 hover:-translate-y-0.5"
                  } bg-[#1c1c1c]`}
                >
                  <div className="relative aspect-video bg-black">
                    {thumb && (
                      <Image
                        src={thumb}
                        alt={video.snippet.title}
                        fill
                        className="object-cover group-hover:scale-105 transition-transform duration-400"
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                      />
                    )}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity bg-black/50">
                      <div className="w-11 h-11 rounded-full bg-[#E50914] flex items-center justify-center shadow-lg">
                        <svg className="w-5 h-5 text-white ml-0.5" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M8 5v14l11-7z"/>
                        </svg>
                      </div>
                    </div>
                    {isActive && (
                      <div className="absolute top-2 left-2 flex items-center gap-1 bg-[#E50914] text-white text-[9px] px-1.5 py-0.5 rounded font-black uppercase tracking-widest">
                        <span className="w-1.5 h-1.5 rounded-full bg-white live-dot" />
                        Playing
                      </div>
                    )}
                  </div>
                  <div className="p-2.5 sm:p-3">
                    <p className="text-gray-200 text-xs sm:text-sm font-medium leading-snug line-clamp-2">
                      {video.snippet.title}
                    </p>
                    {video.snippet.publishedAt && (
                      <p className="text-gray-600 text-xs mt-1">
                        {new Date(video.snippet.publishedAt).toLocaleDateString("en-IN", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </p>
                    )}
                  </div>
                </button>
              );
            })}
          </div>

          {/* Pagination */}
          <div className="flex justify-center gap-3 mt-10">
            {data?.prevPage && (
              <Link
                href={`/videos?playlistId=${playlistId}&pageToken=${data.prevPage}&title=${encodeURIComponent(title)}`}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#1f1f1f] border border-white/[0.08] rounded-xl text-white text-sm hover:border-[#E50914]/50 hover:text-white transition-all"
              >
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m15 19-7-7 7-7" />
                </svg>
                Previous
              </Link>
            )}
            {data?.nextPage && (
              <Link
                href={`/videos?playlistId=${playlistId}&pageToken=${data.nextPage}&title=${encodeURIComponent(title)}`}
                className="flex items-center gap-2 px-5 py-2.5 bg-[#E50914] text-white rounded-xl text-sm font-bold hover:bg-[#f40612] active:scale-95 transition-all"
              >
                Next
                <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="m9 5 7 7-7 7" />
                </svg>
              </Link>
            )}
          </div>
        </>
      )}
    </div>
  );
}

function PlaylistSkeleton() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6 sm:py-8">
      <div className="skeleton rounded-2xl aspect-video mb-6 sm:mb-8" />
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-4">
        {Array.from({ length: 8 }).map((_, i) => (
          <div key={i} className="rounded-xl overflow-hidden bg-[#1c1c1c]">
            <div className="skeleton aspect-video" />
            <div className="p-3 space-y-2">
              <div className="skeleton h-3.5 rounded-md w-full" />
              <div className="skeleton h-3 rounded-md w-2/3" />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
