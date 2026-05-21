import { NextResponse } from "next/server";
import { fetchSchedule } from "@/lib/api";

export async function GET() {
  try {
    const schedule = await fetchSchedule();
    return NextResponse.json(schedule);
  } catch {
    return NextResponse.json({ status: 0, response: [] }, { status: 500 });
  }
}
