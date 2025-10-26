export interface Appointment {
  appointmentId?: number;
  patientId?: number;
  patientName?: string;
  doctorId?: number;
  doctorName?: string;
  specialization?: string;
  slotId?: number;
  appointmentDate?: string; // ISO date or datetime depending on backend
  status?: string;
}
