export interface MedicalRecord {
  recordId?: number;
  patientId?: number;
  patientName?: string;
  doctorId?: number;
  diagnosisDetails?: string;
  prescriptions?: string;
  recordDate?: string; // ISO date
}
