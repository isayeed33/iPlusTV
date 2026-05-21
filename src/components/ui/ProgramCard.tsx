import Link from "next/link";
import Image from "next/image";
import { Program, Speaker } from "@/lib/types";

interface Props {
  item: Program | Speaker;
  type: "program" | "speaker";
}

function getName(item: Program | Speaker, type: "program" | "speaker") {
  return type === "program"
    ? (item as Program).program_name
    : (item as Speaker).speaker_name;
}

export default function ProgramCard({ item, type }: Props) {
  const name = getName(item, type);
  const href = `/videos?playlistId=${item.id}&title=${encodeURIComponent(name)}`;
  const displayName = name.length > 45 ? name.slice(0, 45) + "…" : name;
  const isCircle = type === "speaker";

  return (
    <Link href={href} className="group block shrink-0 w-36 sm:w-44 md:w-48">
      {/* Card image */}
      <div className={`relative overflow-hidden bg-[#1f1f1f] ${isCircle ? "rounded-2xl w-full" : "aspect-video rounded-xl"} shadow-md`}>
        {item.image_url ? (
          isCircle ? (
            <Image
              src={item.image_url}
              alt={name}
              width={400}
              height={400}
              className="w-full h-auto transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 144px, (max-width: 768px) 176px, 192px"
            />
          ) : (
            <Image
              src={item.image_url}
              alt={name}
              fill
              className="object-contain transition-transform duration-500 group-hover:scale-105"
              sizes="(max-width: 640px) 144px, (max-width: 768px) 176px, 192px"
            />
          )
        ) : (
          <div className={`flex items-center justify-center bg-[#252525] ${isCircle ? "aspect-[3/4]" : "absolute inset-0"}`}>
            {type === "speaker" ? (
              <svg className="w-12 h-12 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 12c2.7 0 4.8-2.1 4.8-4.8S14.7 2.4 12 2.4 7.2 4.5 7.2 7.2 9.3 12 12 12zm0 2.4c-3.2 0-9.6 1.6-9.6 4.8v2.4h19.2v-2.4c0-3.2-6.4-4.8-9.6-4.8z" />
              </svg>
            ) : (
              <svg className="w-10 h-10 text-gray-600" fill="currentColor" viewBox="0 0 24 24">
                <path d="M17 10.5V7c0-.55-.45-1-1-1H4c-.55 0-1 .45-1 1v10c0 .55.45 1 1 1h12c.55 0 1-.45 1-1v-3.5l4 4v-11l-4 4z"/>
              </svg>
            )}
          </div>
        )}

        {/* Hover overlay */}
        <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

        {/* Watch Now button */}
        <div className="absolute inset-0 flex items-end justify-center pb-4 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-y-2 group-hover:translate-y-0">
          <span className="flex items-center gap-1.5 px-3 py-1.5 bg-[#E50914] text-white text-[10px] sm:text-xs font-bold rounded-full tracking-widest uppercase shadow-lg">
            <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 24 24">
              <path d="M8 5v14l11-7z"/>
            </svg>
            Watch
          </span>
        </div>

        {/* Red border ring on hover */}
        <div className="absolute inset-0 rounded-[inherit] ring-0 group-hover:ring-2 ring-[#E50914]/60 transition-all duration-300" />
      </div>

      {/* Name */}
      <p className="mt-2.5 text-gray-400 text-xs sm:text-[13px] leading-tight group-hover:text-white transition-colors text-center line-clamp-2 px-1">
        {displayName}
      </p>
    </Link>
  );
}
