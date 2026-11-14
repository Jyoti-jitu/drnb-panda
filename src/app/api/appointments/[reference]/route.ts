import { NextRequest, NextResponse } from "next/server";
import { getAppointmentByReference, updateAppointmentStatus } from "@/lib/appointments";
import { AppointmentStatus } from "@/lib/types";

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ reference: string }> }
) {
  try {
    const { reference } = await params;
    const appointment = await getAppointmentByReference(reference);

    if (!appointment) {
      return NextResponse.json(
        { success: false, error: "Appointment reference not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, appointment });
  } catch (error) {
    console.error("Reference query error:", error);
    return NextResponse.json(
      { success: false, error: "Server error querying appointment" },
      { status: 500 }
    );
  }
}

export async function PATCH(
  req: NextRequest,
  { params }: { params: Promise<{ reference: string }> }
) {
  try {
    const { reference } = await params;
    const existing = await getAppointmentByReference(reference);

    if (!existing) {
      return NextResponse.json(
        { success: false, error: "Appointment not found" },
        { status: 404 }
      );
    }

    const body = await req.json();
    const { status, adminNotes } = body as {
      status?: AppointmentStatus;
      adminNotes?: string;
    };

    if (!status && adminNotes === undefined) {
      return NextResponse.json(
        { success: false, error: "No update parameters provided" },
        { status: 400 }
      );
    }

    const updated = await updateAppointmentStatus(
      existing.id,
      status || existing.status,
      adminNotes
    );

    return NextResponse.json({ success: true, appointment: updated });
  } catch (error) {
    console.error("Update error:", error);
    return NextResponse.json(
      { success: false, error: "Failed to update appointment" },
      { status: 500 }
    );
  }
}
