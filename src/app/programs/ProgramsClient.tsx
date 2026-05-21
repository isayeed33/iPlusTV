"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import Image from "next/image";
import { Program } from "@/lib/types";

interface Props {
  programs: Program[];
}

export default function ProgramsClient({ programs }: Props) {
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return programs;
    return programs.filter((p) => p.program_name.toLowerCase().includes(q));
  }, [programs, query]);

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
            placeholder="Search programs…"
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
          <p className="text-gray-500 text-sm">No programs found for &ldquo;{query}&rdquo;</p>
          <button onClick={() => setQuery("")} className="text-[#E50914] text-sm hover:underline">
            Clear search
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-3 sm:gap-4">
          {filtered.map((p, i) => (
            <ProgramCard key={`${p.id}-${i}`} program={p} />
          ))}
        </div>
      )}
    </div>
  );
}

function ProgramCard({ program }: { program: Program }) {
  const href = `/videos?playlistId=${program.id}&title=${encodeURIComponent(program.program_name)}`;

  return (
    <Link href={href} className="group block">
      <div className="relative overflow-hidden rounded-xl bg-[#1c1c1c] aspect-video shadow-md">
        {program.image_url ? (
          <Image
            src={program.image_url}
            alt={program.program_name}
            fill
            className="object-contain transition-transform duration-500 group-hover:scale-105"
            sizes="(max-width: 640px) 50vw, (max-width: 768px) 33vw, (max-width: 1024px) 25vw, (max-width: 1280px) 20vw, 16vw"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center bg-[#252525]">
            <svg className="w-10 h-10 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
              <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
            </svg>
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
        <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-[#E50914] text-white text-[10px] sm:text-xs font-bold rounded-full tracking-widest uppercase shadow-lg">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Watch
          </span>
        </div>

        {/* Ring on hover */}
        <div className="absolute inset-0 rounded-[inherit] ring-0 group-hover:ring-2 ring-[#E50914]/50 transition-all duration-300" />
      </div>
      <p className="mt-2.5 text-gray-400 text-[11px] sm:text-xs leading-tight text-center group-hover:text-white transition-colors line-clamp-2 px-1">
        {program.program_name}
      </p>
    </Link>
  );
}
