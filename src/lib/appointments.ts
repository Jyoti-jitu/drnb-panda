import fs from "fs";
import path from "path";
import { Appointment, AppointmentFormData, AppointmentStats, AppointmentStatus } from "./types";
import { getServiceSupabase, isSupabaseConfigured } from "./supabase";

const DATA_DIR = path.join(process.cwd(), "data");
const DATA_FILE = path.join(DATA_DIR, "appointments.json");

// Ensure data folder and initial sample appointments exist
function ensureDataFile(): Appointment[] {
  if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR, { recursive: true });
  }

  if (!fs.existsSync(DATA_FILE)) {
    const initialAppointments: Appointment[] = [
      {
        id: "apt-001",
        referenceCode: "SBC-2026-9481",
        patientName: "Soumya Ranjan Dash",
        mobileNumber: "9861023456",
        email: "soumya.dash@example.com",
        preferredLocation: "Saheed Nagar, Bhubaneswar",
        appointmentDate: "2026-11-16",
        preferredTime: "10:30 AM",
        treatmentCategory: "Root Canal Treatment",
        additionalMessage: "Experiencing sensitivity and ache in upper left premolar for 4 days.",
        status: "Confirmed",
        adminNotes: "Confirmed by Dr. N. B. Panda for examination and rotary endodontic assessment.",
        createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
        updatedAt: new Date(Date.now() - 86400000).toISOString(),
      },
      {
        id: "apt-002",
        referenceCode: "SBC-2026-4128",
        patientName: "Meenakshi Patnaik",
        mobileNumber: "9439187654",
        email: "meenakshi.p@example.com",
        preferredLocation: "Saheed Nagar, Bhubaneswar",
        appointmentDate: "2026-11-17",
        preferredTime: "06:30 PM",
        treatmentCategory: "Smile Design & Cosmetic Dentistry",
        additionalMessage: "Inquiry regarding teeth whitening and anterior gap closure.",
        status: "Pending",
        adminNotes: "Awaiting patient confirmation call.",
        createdAt: new Date(Date.now() - 3600000 * 4).toISOString(),
        updatedAt: new Date(Date.now() - 3600000 * 4).toISOString(),
      },
      {
        id: "apt-003",
        referenceCode: "SBC-2026-7732",
        patientName: "Alok Kumar Samal",
        mobileNumber: "7008129845",
        email: "alok.samal@example.com",
        preferredLocation: "Saheed Nagar, Bhubaneswar",
        appointmentDate: "2026-11-15",
        preferredTime: "11:00 AM",
        treatmentCategory: "Dental Implants",
        additionalMessage: "Missing lower right first molar, evaluating implant restoration.",
        status: "Confirmed",
        adminNotes: "Pre-implant radiograph requested.",
        createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
        updatedAt: new Date(Date.now() - 86400000 * 2).toISOString(),
      },
      {
        id: "apt-004",
        referenceCode: "SBC-2026-1989",
        patientName: "Debasis Tripathy",
        mobileNumber: "9937012398",
        preferredLocation: "Jayadev Vihar, Bhubaneswar",
        appointmentDate: "2026-11-18",
        preferredTime: "05:00 PM",
        treatmentCategory: "General Dentistry",
        additionalMessage: "Routine dental checkup and ultrasonic scaling.",
        status: "Pending",
        createdAt: new Date(Date.now() - 1800000).toISOString(),
        updatedAt: new Date(Date.now() - 1800000).toISOString(),
      },
    ];
    fs.writeFileSync(DATA_FILE, JSON.stringify(initialAppointments, null, 2), "utf-8");
    return initialAppointments;
  }

  try {
    const raw = fs.readFileSync(DATA_FILE, "utf-8");
    return JSON.parse(raw) as Appointment[];
  } catch (err) {
    console.error("Error reading appointments data file:", err);
    return [];
  }
}

function saveAppointmentsToFile(appointments: Appointment[]): void {
  ensureDataFile();
  fs.writeFileSync(DATA_FILE, JSON.stringify(appointments, null, 2), "utf-8");
}

export function generateAppointmentReference(): string {
  const randomDigits = Math.floor(1000 + Math.random() * 9000);
  return `SBC-2026-${randomDigits}`;
}

// Create an appointment (Supabase or JSON fallback)
export async function createAppointment(data: AppointmentFormData): Promise<Appointment> {
  const referenceCode = generateAppointmentReference();
  const now = new Date().toISOString();

  const newAppointment: Appointment = {
    id: `apt-${Date.now()}-${Math.random().toString(36).substring(2, 6)}`,
    referenceCode,
    patientName: data.patientName.trim(),
    mobileNumber: data.mobileNumber.trim(),
    email: data.email?.trim() || undefined,
    preferredLocation: data.preferredLocation || "Saheed Nagar, Bhubaneswar",
    appointmentDate: data.appointmentDate,
    preferredTime: data.preferredTime,
    treatmentCategory: data.treatmentCategory,
    additionalMessage: data.additionalMessage?.trim() || undefined,
    status: "Pending",
    createdAt: now,
    updatedAt: now,
  };

  if (isSupabaseConfigured) {
    try {
      const client = getServiceSupabase();
      if (client) {
        const { data: inserted, error } = await client
          .from("appointments")
          .insert({
            reference_code: newAppointment.referenceCode,
            patient_name: newAppointment.patientName,
            mobile_number: newAppointment.mobileNumber,
            email: newAppointment.email,
            preferred_location: newAppointment.preferredLocation,
            appointment_date: newAppointment.appointmentDate,
            preferred_time: newAppointment.preferredTime,
            treatment_category: newAppointment.treatmentCategory,
            additional_message: newAppointment.additionalMessage,
            status: "Pending",
          })
          .select()
          .single();

        if (error) throw error;
        if (inserted) {
          return {
            id: inserted.id,
            referenceCode: inserted.reference_code,
            patientName: inserted.patient_name,
            mobileNumber: inserted.mobile_number,
            email: inserted.email,
            preferredLocation: inserted.preferred_location,
            appointmentDate: inserted.appointment_date,
            preferredTime: inserted.preferred_time,
            treatmentCategory: inserted.treatment_category,
            additionalMessage: inserted.additional_message,
            status: inserted.status as AppointmentStatus,
            adminNotes: inserted.admin_notes,
            createdAt: inserted.created_at,
            updatedAt: inserted.updated_at,
          };
        }
      }
    } catch (e) {
      console.warn("Supabase insert failed, falling back to local storage:", e);
    }
  }

  // Local fallback
  const all = ensureDataFile();
  all.unshift(newAppointment);
  saveAppointmentsToFile(all);
  return newAppointment;
}

// Get all appointments with optional filters
export async function getAppointments(filters?: {
  status?: string;
  query?: string;
  location?: string;
}): Promise<Appointment[]> {
  if (isSupabaseConfigured) {
    try {
      const client = getServiceSupabase();
      if (client) {
        let q = client.from("appointments").select("*").order("created_at", { ascending: false });
        if (filters?.status && filters.status !== "All") {
          q = q.eq("status", filters.status);
        }
        if (filters?.location && filters.location !== "All") {
          q = q.ilike("preferred_location", `%${filters.location}%`);
        }
        const { data, error } = await q;
        if (!error && data) {
          let list: Appointment[] = data.map((item) => ({
            id: item.id,
            referenceCode: item.reference_code,
            patientName: item.patient_name,
            mobileNumber: item.mobile_number,
            email: item.email,
            preferredLocation: item.preferred_location,
            appointmentDate: item.appointment_date,
            preferredTime: item.preferred_time,
            treatmentCategory: item.treatment_category,
            additionalMessage: item.additional_message,
            status: item.status as AppointmentStatus,
            adminNotes: item.admin_notes,
            createdAt: item.created_at,
            updatedAt: item.updated_at,
          }));

          if (filters?.query) {
            const queryLower = filters.query.toLowerCase();
            list = list.filter(
              (a) =>
                a.patientName.toLowerCase().includes(queryLower) ||
                a.mobileNumber.includes(queryLower) ||
                a.referenceCode.toLowerCase().includes(queryLower) ||
                a.treatmentCategory.toLowerCase().includes(queryLower)
            );
          }
          return list;
        }
      }
    } catch (e) {
      console.warn("Supabase fetch failed, fallback to local storage:", e);
    }
  }

  let list = ensureDataFile();
  if (filters?.status && filters.status !== "All") {
    list = list.filter((a) => a.status === filters.status);
  }
  if (filters?.location && filters.location !== "All") {
    list = list.filter((a) => a.preferredLocation.includes(filters.location!));
  }
  if (filters?.query) {
    const qLower = filters.query.toLowerCase();
    list = list.filter(
      (a) =>
        a.patientName.toLowerCase().includes(qLower) ||
        a.mobileNumber.includes(qLower) ||
        a.referenceCode.toLowerCase().includes(qLower) ||
        a.treatmentCategory.toLowerCase().includes(qLower)
    );
  }
  return list;
}

// Get appointment by reference code
export async function getAppointmentByReference(referenceCode: string): Promise<Appointment | null> {
  const code = referenceCode.trim().toUpperCase();

  if (isSupabaseConfigured) {
    try {
      const client = getServiceSupabase();
      if (client) {
        const { data, error } = await client
          .from("appointments")
          .select("*")
          .ilike("reference_code", code)
          .single();
        if (!error && data) {
          return {
            id: data.id,
            referenceCode: data.reference_code,
            patientName: data.patient_name,
            mobileNumber: data.mobile_number,
            email: data.email,
            preferredLocation: data.preferred_location,
            appointmentDate: data.appointment_date,
            preferredTime: data.preferred_time,
            treatmentCategory: data.treatment_category,
            additionalMessage: data.additional_message,
            status: data.status as AppointmentStatus,
            adminNotes: data.admin_notes,
            createdAt: data.created_at,
            updatedAt: data.updated_at,
          };
        }
      }
    } catch (e) {
      console.warn("Supabase reference fetch error, checking local storage:", e);
    }
  }

  const list = ensureDataFile();
  const found = list.find((a) => a.referenceCode.toUpperCase() === code);
  return found || null;
}

// Update appointment status and admin notes
export async function updateAppointmentStatus(
  id: string,
  status: AppointmentStatus,
  adminNotes?: string
): Promise<Appointment | null> {
  const now = new Date().toISOString();

  if (isSupabaseConfigured) {
    try {
      const client = getServiceSupabase();
      if (client) {
        const payload: Record<string, unknown> = {
          status,
          updated_at: now,
        };
        if (adminNotes !== undefined) {
          payload.admin_notes = adminNotes;
        }

        const { data, error } = await client
          .from("appointments")
          .update(payload)
          .eq("id", id)
          .select()
          .single();

        if (!error && data) {
          return {
            id: data.id,
            referenceCode: data.reference_code,
            patientName: data.patient_name,
            mobileNumber: data.mobile_number,
            email: data.email,
            preferredLocation: data.preferred_location,
            appointmentDate: data.appointment_date,
            preferredTime: data.preferred_time,
            treatmentCategory: data.treatment_category,
            additionalMessage: data.additional_message,
            status: data.status as AppointmentStatus,
            adminNotes: data.admin_notes,
            createdAt: data.created_at,
            updatedAt: data.updated_at,
          };
        }
      }
    } catch (e) {
      console.warn("Supabase status update error, updating local storage:", e);
    }
  }

  const list = ensureDataFile();
  const index = list.findIndex((a) => a.id === id);
  if (index === -1) return null;

  list[index].status = status;
  list[index].updatedAt = now;
  if (adminNotes !== undefined) {
    list[index].adminNotes = adminNotes;
  }

  saveAppointmentsToFile(list);
  return list[index];
}

// Compute statistics for the admin dashboard
export async function getAppointmentStats(): Promise<AppointmentStats> {
  const appointments = await getAppointments();
  const todayStr = new Date().toISOString().split("T")[0];

  return {
    total: appointments.length,
    pending: appointments.filter((a) => a.status === "Pending").length,
    confirmed: appointments.filter((a) => a.status === "Confirmed").length,
    completed: appointments.filter((a) => a.status === "Completed").length,
    cancelled: appointments.filter((a) => a.status === "Cancelled").length,
    rescheduled: appointments.filter((a) => a.status === "Rescheduled").length,
    todayCount: appointments.filter((a) => a.appointmentDate === todayStr).length,
  };
}
