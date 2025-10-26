export interface Bill {
  billId?: number;
  appointmentId?: number;
  patientId?: number;
  amount?: number;
  issuedDate?: string; // ISO date
  status?: string;
  details?: string;
}
