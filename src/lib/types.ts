export type AppointmentStatus =
  | "Pending"
  | "Confirmed"
  | "Rescheduled"
  | "Completed"
  | "Cancelled";

export interface Appointment {
  id: string;
  referenceCode: string;
  patientName: string;
  mobileNumber: string;
  email?: string;
  preferredLocation: string;
  appointmentDate: string;
  preferredTime: string;
  treatmentCategory: string;
  additionalMessage?: string;
  status: AppointmentStatus;
  adminNotes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface AppointmentFormData {
  patientName: string;
  mobileNumber: string;
  email?: string;
  preferredLocation: string;
  appointmentDate: string;
  preferredTime: string;
  treatmentCategory: string;
  additionalMessage?: string;
}

export interface AppointmentStats {
  total: number;
  pending: number;
  confirmed: number;
  completed: number;
  cancelled: number;
  rescheduled: number;
  todayCount: number;
}
