"use client";

import { useRef } from "react";
import Link from "next/link";

interface Props {
  title: string;
  children: React.ReactNode;
  viewAllHref?: string;
}

export default function ContentRow({ title, children, viewAllHref }: Props) {
  const trackRef = useRef<HTMLDivElement>(null);

  const scroll = (dir: "left" | "right") => {
    if (!trackRef.current) return;
    const amount = trackRef.current.offsetWidth * 0.75;
    trackRef.current.scrollBy({ left: dir === "right" ? amount : -amount, behavior: "smooth" });
  };

  return (
    <section className="mt-10 sm:mt-12">
      {/* Section header */}
      <div className="flex items-center justify-between mb-4 px-4 sm:px-8">
        <div className="flex items-center gap-3">
          <span className="w-1 h-6 bg-[#E50914] rounded-full shrink-0" />
          <h2 className="text-white text-lg sm:text-xl font-bold tracking-tight">{title}</h2>
        </div>
        {viewAllHref && (
          <Link
            href={viewAllHref}
            className="flex items-center gap-1 text-[#E50914] text-sm font-medium hover:text-[#f40612] transition-colors group"
          >
            See All
            <svg className="w-4 h-4 transition-transform group-hover:translate-x-0.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m9 18 6-6-6-6" />
            </svg>
          </Link>
        )}
      </div>

      {/* Scroll container */}
      <div className="relative group/row">
        {/* Left arrow */}
        <button
          onClick={() => scroll("left")}
          aria-label="Scroll left"
          className="absolute left-0 top-0 bottom-4 z-10 w-10 sm:w-14 flex items-center justify-center
            bg-gradient-to-r from-[#141414] to-transparent
            opacity-0 group-hover/row:opacity-100 transition-opacity duration-200
            focus-visible:opacity-100"
        >
          <div className="w-8 h-8 rounded-full bg-black/70 border border-white/20 flex items-center justify-center hover:bg-[#E50914]/80 hover:border-[#E50914] transition-colors">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m15 19-7-7 7-7" />
            </svg>
          </div>
        </button>

        {/* Track */}
        <div
          ref={trackRef}
          className="carousel-track flex gap-3 sm:gap-4 overflow-x-auto scroll-smooth pb-4 px-4 sm:px-8"
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        >
          {children}
        </div>

        {/* Right arrow */}
        <button
          onClick={() => scroll("right")}
          aria-label="Scroll right"
          className="absolute right-0 top-0 bottom-4 z-10 w-10 sm:w-14 flex items-center justify-center
            bg-gradient-to-l from-[#141414] to-transparent
            opacity-0 group-hover/row:opacity-100 transition-opacity duration-200
            focus-visible:opacity-100"
        >
          <div className="w-8 h-8 rounded-full bg-black/70 border border-white/20 flex items-center justify-center hover:bg-[#E50914]/80 hover:border-[#E50914] transition-colors">
            <svg className="w-4 h-4 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="m9 5 7 7-7 7" />
            </svg>
          </div>
        </button>
      </div>
    </section>
  );
}
