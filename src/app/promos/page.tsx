import PageHeader from "@/components/ui/PageHeader";
import PlaylistClient from "../videos/PlaylistClient";

export const metadata = { title: "Promos — iPlus TV" };

const PROMOS_PLAYLIST_ID = "PLsF39TzFrYcX4I8Nh8bWDmYTP83KUrLat";

export default function PromosPage() {
  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title="Promos" subtitle="iPlus TV promotional videos" />
      <PlaylistClient
        playlistId={PROMOS_PLAYLIST_ID}
        pageToken={1}
        title="Promos"
      />
    </div>
  );
}

