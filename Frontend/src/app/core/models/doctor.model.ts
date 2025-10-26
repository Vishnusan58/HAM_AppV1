export interface Doctor {
  doctorId?: number;
  name?: string;
  doctorName?: string;
  specialization?: string;
  doctorSpecialization?: { specializationName?: string } | string;
  phone?: string;
  email?: string;
  // additional optional fields
  fee?: number;
  
}
