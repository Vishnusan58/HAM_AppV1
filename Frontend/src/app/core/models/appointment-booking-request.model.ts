export interface AppointmentBookingRequest {
  patientName: string;
  patientAge: number;
  patientGender: string;
  patientPhone: string;
  doctorSpecialization: string;
  appointmentDate: string; // ISO date (YYYY-MM-DD)
  preferredSlotId?: number; // optional: desired SlotEntity.slotId
}
