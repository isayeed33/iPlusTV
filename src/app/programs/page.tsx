import { fetchPrograms } from "@/lib/api";
import { Program } from "@/lib/types";
import ProgramsClient from "./ProgramsClient";
import PageHeader from "@/components/ui/PageHeader";

export const revalidate = 3600;
export const metadata = { title: "Programs — iPlus TV" };

export default async function ProgramsPage() {
  let programs: Program[] = [];
  try {
    programs = await fetchPrograms();
  } catch {}

  return (
    <div className="bg-[#141414] min-h-screen pt-16 md:pt-[106px]">
      <PageHeader title="All Programs" subtitle={`${programs.length} programs available`} />
      <ProgramsClient programs={programs} />
    </div>
  );
}

