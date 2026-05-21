"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Speaker } from "@/lib/types";

interface Props {
  speakers: Speaker[];
}

export default function SpeakersClient({ speakers }: Props) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return speakers;
    return speakers.filter((s) => s.speaker_name.toLowerCase().includes(q));
  }, [speakers, query]);

  return (
    <div className="max-w-[1400px] mx-auto px-4 sm:px-8 py-6">

      {/* Search bar */}
      <div className="mb-8 flex justify-center">
        <div className="relative w-full max-w-lg">
          <svg
            className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 w-4 h-4 pointer-events-none"
            fill="none" stroke="currentColor" viewBox="0 0 24 24"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2}
              d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
          </svg>
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search speakers…"
            className="w-full bg-[#1c1c1c] border border-white/[0.08] text-gray-200 text-sm rounded-xl pl-11 pr-10 py-3 focus:outline-none focus:border-[#E50914]/60 focus:bg-[#212121] placeholder-gray-600 transition-all"
          />
          {query && (
            <button
              onClick={() => setQuery("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-white/[0.08] flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/[0.14] transition-colors"
            >
              <svg className="w-3 h-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18 18 6M6 6l12 12" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Result count */}
      {query && (
        <p className="text-gray-600 text-sm mb-5">
          {filtered.length} result{filtered.length !== 1 ? "s" : ""} for &ldquo;<span className="text-gray-400">{query}</span>&rdquo;
        </p>
      )}

      {/* Grid */}
      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-28 gap-4">
          <div className="w-16 h-16 rounded-full bg-[#1f1f1f] flex items-center justify-center">
            <svg className="w-7 h-7 text-gray-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5}
                d="M21 21l-4.35-4.35M17 11A6 6 0 1 1 5 11a6 6 0 0 1 12 0z" />
            </svg>
          </div>
          <p className="text-gray-500 text-sm">No speakers found for &ldquo;{query}&rdquo;</p>
          <button onClick={() => setQuery("")} className="text-[#E50914] text-sm hover:underline">
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-4 sm:gap-6">
          {filtered.map((s, i) => (
            <SpeakerCard key={`${s.id}-${i}`} speaker={s} />
          ))}
        </div>
      )}
    </div>
  );
}

function SpeakerCard({ speaker }: { speaker: Speaker }) {
  const href = `/videos?playlistId=${speaker.id}&title=${encodeURIComponent(speaker.speaker_name)}`;

  return (
    <Link href={href} className="group block text-center">
      <div className="relative w-full rounded-2xl overflow-hidden bg-[#252525] shadow-lg ring-2 ring-transparent group-hover:ring-[#E50914]/60 transition-all duration-300">
        {speaker.image_url ? (
          <Image
            src={speaker.image_url}
            alt={speaker.speaker_name}
            width={400}
            height={400}
            className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, 16vw"
          />
        ) : (
          <div className="flex items-center justify-center aspect-square">
            <svg className="w-12 h-12 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z"/>
            </svg>
          </div>
        )}

        {/* Hover overlay with play icon */}
        <div className="absolute inset-0 bg-black/60 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
          <svg className="w-8 h-8 text-white drop-shadow-lg" fill="currentColor" viewBox="0 0 24 24">
            <path d="M8 5v14l11-7z"/>
          </svg>
        </div>
      </div>

      {/* Name */}
      <p className="mt-3 text-gray-400 text-xs sm:text-sm font-medium leading-tight group-hover:text-white transition-colors line-clamp-2">
        {speaker.speaker_name}
      </p>
    </Link>
  );
}
