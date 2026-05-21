import PageHeader from "@/components/ui/PageHeader";
import PlaylistClient from "../videos/PlaylistClient";

export const metadata = { title: "Short Clips — iPlus TV" };

const SHORT_CLIPS_PLAYLIST_ID = "PLsF39TzFrYcUkqi3rmJJsSbRQN7CNHTkH";

export default function ShortClipsPage() {
  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title="Short Clips" subtitle="Quick Islamic reminders and clips" />
      <PlaylistClient
        playlistId={SHORT_CLIPS_PLAYLIST_ID}
        pageToken={1}
        title="Short Clips"
      />
    </div>
  );
}

