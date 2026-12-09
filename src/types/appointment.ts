
export type AppointmentStatus =
  | "pending"
  | "confirmed"
  | "cancelled"
  | "completed";

export interface Appointment {
  id: string;
  clientName: string;
  email: string;
  phone: string;
  service: string;
  appointmentDate: string;
  appointmentTime: string;
  message?: string;
  status: AppointmentStatus;
  createdAt: string;

  assignedPhysio?: string;
  assignedPhysioId?: string;
  adminNotes?: string;
}
