import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { createAppointment, getAppointments } from "@/lib/appointments";

const appointmentSchema = z.object({
  patientName: z.string().min(2, "Patient name must be at least 2 characters"),
  mobileNumber: z
    .string()
    .min(10, "Valid 10-digit mobile number required")
    .regex(/^[0-9+\s-]{10,15}$/, "Invalid mobile number format"),
  email: z.string().email("Invalid email address").optional().or(z.literal("")),
  preferredLocation: z.string().min(2, "Please choose a location"),
  appointmentDate: z.string().min(8, "Please select an appointment date"),
  preferredTime: z.string().min(2, "Please select a preferred time slot"),
  treatmentCategory: z.string().min(2, "Please select a dental service"),
  additionalMessage: z.string().max(500, "Message cannot exceed 500 characters").optional().or(z.literal("")),
});

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const validated = appointmentSchema.parse(body);

    const appointment = await createAppointment({
      patientName: validated.patientName,
      mobileNumber: validated.mobileNumber,
      email: validated.email || undefined,
      preferredLocation: validated.preferredLocation,
      appointmentDate: validated.appointmentDate,
      preferredTime: validated.preferredTime,
      treatmentCategory: validated.treatmentCategory,
      additionalMessage: validated.additionalMessage || undefined,
    });

    return NextResponse.json(
      {
        success: true,
        message: "Appointment request submitted successfully.",
        appointment,
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    if (error instanceof z.ZodError) {
      return NextResponse.json(
        {
          success: false,
          error: "Validation error",
          details: error.flatten().fieldErrors,
        },
        { status: 400 }
      );
    }
    console.error("Appointment creation error:", error);
    return NextResponse.json(
      {
        success: false,
        error: "Failed to submit appointment. Please try again or call the clinic directly.",
      },
      { status: 500 }
    );
  }
}

export async function GET(req: NextRequest) {
  try {
    const { searchParams } = new URL(req.url);
    const status = searchParams.get("status") || undefined;
    const query = searchParams.get("query") || undefined;
    const location = searchParams.get("location") || undefined;

    const list = await getAppointments({ status, query, location });
    return NextResponse.json({ success: true, appointments: list });
  } catch (error) {
    console.error("Failed to fetch appointments:", error);
    return NextResponse.json(
      { success: false, error: "Unable to retrieve appointments" },
      { status: 500 }
    );
  }
}
