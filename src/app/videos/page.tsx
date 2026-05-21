import { Suspense } from "react";
import PageHeader from "@/components/ui/PageHeader";
import PlaylistClient from "./PlaylistClient";

export const metadata = { title: "Videos — iPlus TV" };

interface Props {
  searchParams: Promise<{ playlistId?: string; pageToken?: string; title?: string }>;
}

export default async function VideosPage({ searchParams }: Props) {
  const params = await searchParams;
  const { playlistId = "", pageToken = "1", title = "Playlist" } = params;

  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title={decodeURIComponent(title)} subtitle="Select a video to watch" />
      <PlaylistClient playlistId={playlistId} pageToken={Number(pageToken)} title={title} />
    </div>
  );
}

