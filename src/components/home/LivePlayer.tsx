"use client";

import dynamic from "next/dynamic";

// eslint-disable-next-line @typescript-eslint/no-explicit-any
const ReactPlayer = dynamic(() => import("react-player"), { ssr: false }) as any;

interface Props {
  streamUrl: string;
}

export default function LivePlayer({ streamUrl }: Props) {
  return (
    <div className="relative w-full rounded-xl overflow-hidden bg-black aspect-video">
      <ReactPlayer
        url={streamUrl}
        playing={false}
        controls
        width="100%"
        height="100%"
        style={{ position: "absolute", top: 0, left: 0 }}
        config={{ file: { forceHLS: true, hlsOptions: { maxBufferLength: 30 } } }}
        fallback={
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-[#0a0a0a]">
            <span className="w-3 h-3 bg-[#E50914] rounded-full animate-pulse" />
            <p className="text-gray-400 text-sm">Loading live stream…</p>
          </div>
        }
      />
    </div>
  );
}
