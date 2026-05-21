import { NextResponse } from "next/server";

export async function GET() {
  try {
    const res = await fetch(
      "https://lollypopy.in/iplus-admin/index.php/Service/programNameList",
      {
        method: "POST",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: "",
        next: { revalidate: 3600 },
      }
    );
    const data = await res.json();
    return NextResponse.json(data);
  } catch {
    return NextResponse.json({ status: 0, response: [] }, { status: 500 });
  }
}
