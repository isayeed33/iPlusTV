import { fetchSpeakers } from "@/lib/api";
import { Speaker } from "@/lib/types";
import SpeakersClient from "./SpeakersClient";
import PageHeader from "@/components/ui/PageHeader";

export const revalidate = 3600;
export const metadata = { title: "Speakers — iPlus TV" };

export default async function SpeakersPage() {
  let speakers: Speaker[] = [];
  try {
    speakers = await fetchSpeakers();
  } catch {}

  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title="Our Speakers" subtitle={`${speakers.length} speakers`} />
      <SpeakersClient speakers={speakers} />
    </div>
  );
}

