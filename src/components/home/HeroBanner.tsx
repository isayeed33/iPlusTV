"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

interface Slide {
  image: string;
  url?: string;
  title?: string;
}

interface Props {
  slides?: Slide[];
}

export default function HeroBanner({ slides = [] }: Props) {
  const [current, setCurrent] = useState(0);
  const items = slides.length > 0 ? slides : [];

  useEffect(() => {
    if (items.length <= 1) return;
    const t = setInterval(() => setCurrent((c) => (c + 1) % items.length), 5000);
    return () => clearInterval(t);
  }, [items.length]);

  return (
    <div className="relative w-full h-[52vw] max-h-[640px] min-h-[360px] sm:min-h-[440px] overflow-hidden bg-black">
      {/* Slides */}
      {items.map((slide, i) => (
        <div
          key={i}
          className={`absolute inset-0 transition-opacity duration-700 ${i === current ? "opacity-100" : "opacity-0"}`}
        >
          <Image
            src={slide.image}
            alt={slide.title ?? "iPlus TV"}
            fill
            priority={i === 0}
            className="object-cover"
            sizes="100vw"
          />
        </div>
      ))}

      {/* Fallback gradient when no slides */}
      {items.length === 0 && (
        <div className="absolute inset-0 bg-gradient-to-br from-[#1a0000] via-[#0d0d0d] to-[#141414]">
          <div
            className="absolute inset-0 opacity-30"
            style={{ backgroundImage: "radial-gradient(ellipse at 25% 60%, #E50914 0%, transparent 55%)" }}
          />
          <div
            className="absolute inset-0 opacity-10"
            style={{ backgroundImage: "radial-gradient(ellipse at 75% 40%, #ff6b35 0%, transparent 50%)" }}
          />
        </div>
      )}

      {/* Netflix-style gradients */}
      <div className="absolute inset-0 bg-gradient-to-r from-black/85 via-black/40 to-transparent" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#141414] via-transparent to-black/20" />

      {/* Content */}
      <div className="absolute inset-0 flex flex-col justify-center px-6 sm:px-12 md:px-16">
        <div className="max-w-lg">
          {/* LIVE badge */}
          <div className="flex items-center gap-2 mb-5">
            <span className="w-2 h-2 bg-[#E50914] rounded-full live-dot" />
            <span className="text-[#E50914] text-[10px] sm:text-xs font-black uppercase tracking-[0.2em]">Live Now</span>
            <span className="hidden sm:block text-gray-600 text-xs">·</span>
            <span className="hidden sm:block text-gray-500 text-xs">iPlus TV 24/7</span>
          </div>

          {/* Logo / Title */}
          <div className="mb-4">
            <Image
              src="/logo.png"
              alt="iPlus TV"
              width={200}
              height={80}
              className="h-12 sm:h-16 md:h-20 w-auto object-contain"
              priority
            />
          </div>

          {/* Tagline */}
          <p className="text-gray-300 text-sm sm:text-base md:text-lg leading-relaxed mb-6 max-w-sm">
            Behtar Zindagi ke Liye — Islamic family channel for education, peace &amp; values.
          </p>

          {/* CTAs */}
          <div className="flex flex-wrap gap-3">
            <Link
              href="/programs"
              className="flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 bg-[#E50914] text-white font-bold rounded-lg hover:bg-[#f40612] active:scale-95 transition-all text-sm shadow-lg shadow-red-900/40"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z"/>
              </svg>
              Watch Programs
            </Link>
            <Link
              href="/schedule"
              className="flex items-center gap-2 px-5 sm:px-7 py-2.5 sm:py-3 bg-white/10 backdrop-blur-sm text-white font-bold rounded-lg hover:bg-white/20 active:scale-95 transition-all text-sm border border-white/20"
            >
              <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 0 1 2.25-2.25h13.5A2.25 2.25 0 0 1 21 7.5v11.25" />
              </svg>
              Schedule
            </Link>
          </div>
        </div>
      </div>

      {/* Slide indicators */}
      {items.length > 1 && (
        <div className="absolute bottom-6 sm:bottom-8 right-6 sm:right-12 flex gap-1.5">
          {items.map((_, i) => (
            <button
              key={i}
              onClick={() => setCurrent(i)}
              aria-label={`Slide ${i + 1}`}
              className={`h-1 rounded-full transition-all duration-300 ${
                i === current ? "w-8 bg-[#E50914]" : "w-2 bg-white/30 hover:bg-white/50"
              }`}
            />
          ))}
        </div>
      )}
    </div>
  );
}
