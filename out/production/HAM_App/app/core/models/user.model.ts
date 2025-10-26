export interface User {
  id?: number;
  name: string;
  email: string;
  password?: string;  // Optional for security
  role?: 'ADMIN' | 'DOCTOR' | 'PATIENT';
}
