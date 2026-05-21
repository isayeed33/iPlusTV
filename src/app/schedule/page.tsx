import { fetchSchedule } from "@/lib/api";
import { ScheduleResponse } from "@/lib/types";
import ScheduleClient from "./ScheduleClient";
import PageHeader from "@/components/ui/PageHeader";

export const revalidate = 3600;
export const metadata = { title: "Schedule — iPlus TV" };

const DAYS = ["monday", "tuesday", "wednesday", "thursday", "friday", "saturday", "sunday"];

export default async function SchedulePage() {
  let schedule: ScheduleResponse | null = null;
  try {
    schedule = await fetchSchedule();
  } catch {}

  // JS getDay(): 0=Sun,1=Mon...6=Sat â†’ map to our 0=Mon...6=Sun index
  const jsDay = new Date().getDay();
  const currentDay = DAYS[jsDay === 0 ? 6 : jsDay - 1];

  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title="Program Schedule" subtitle="Day-wise broadcast schedule" />
      <ScheduleClient schedule={schedule} currentDay={currentDay} />
    </div>
  );
}

