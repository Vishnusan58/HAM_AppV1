export interface MedicalRecordRequest {
  patientId: number;
  doctorId: number;
  diagnosisDetails: string;
  prescriptions?: string;
}
