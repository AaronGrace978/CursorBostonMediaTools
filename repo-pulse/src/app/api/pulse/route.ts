import { buildPulse } from "@/lib/github";
import { NextResponse } from "next/server";

export async function GET() {
  try {
    const data = await buildPulse();
    return NextResponse.json(data);
  } catch (e) {
    const message = e instanceof Error ? e.message : "Unknown error";
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
