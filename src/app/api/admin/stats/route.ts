import { NextResponse } from "next/server";
import { getAppointmentStats } from "@/lib/appointments";

export async function GET() {
  try {
    const stats = await getAppointmentStats();
    return NextResponse.json({ success: true, stats });
  } catch (err) {
    console.error("Stats API error:", err);
    return NextResponse.json(
      { success: false, error: "Failed to calculate stats" },
      { status: 500 }
    );
  }
}
