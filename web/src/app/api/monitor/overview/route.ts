import { NextResponse } from "next/server";
import { getMonitorSnapshot } from "@/lib/monitor";

export async function GET(request: Request) {
  const key = process.env.MONITOR_KEY;
  if (key) {
    const header = request.headers.get("x-monitor-key");
    const url = new URL(request.url);
    const q = url.searchParams.get("key");
    if (header !== key && q !== key) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
  }

  return NextResponse.json(getMonitorSnapshot());
}
