import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { Appointment } from '../models/appointment.model';
import { AppointmentBookingRequest } from '../models/appointment-booking-request.model';
import { Doctor } from '../models/doctor.model';
import { Slot } from '../models/slot.model';

@Injectable({
  providedIn: 'root' // ensures singleton and avoids manual provider registration
})
export class ApiService {
  // Update BASE_URL to point to your backend server
  BASE_URL = 'http://localhost:3232';

  constructor(private http: HttpClient) {}

  // Auth
  login(payload: any): Observable<any> {
    try {
      return this.http.post(`${this.BASE_URL}/auth/login`, payload);
    } catch (e) {
      return of({ token: 'demo' });
    }
  }

  register(payload: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/auth/register`, payload);
  }

  // Doctors
  getDoctors(): Observable<Doctor[]> {
    return this.http.get<Doctor[]>(`${this.BASE_URL}/doctors`);
  }

  addDoctor(payload: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/doctors`, payload);
  }

  deleteDoctor(id: any): Observable<any> {
    return this.http.delete(`${this.BASE_URL}/doctors/${id}`);
  }

  // Appointments
  bookAppointment(payload: AppointmentBookingRequest): Observable<Appointment> {
    return this.http.post<Appointment>(`${this.BASE_URL}/appointments/book`, payload);
  }

  // <-- NEW METHOD
  getAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.BASE_URL}/appointments`);
  }

  // Slots
  getAvailableSlots(dayName: string, specialization: string): Observable<Slot[]> {
    const params = new URLSearchParams({ dayName, specialization });
    return this.http.get<Slot[]>(`${this.BASE_URL}/slots/available?${params.toString()}`);
  }

  getAllSlots(): Observable<Slot[]> {
    return this.http.get<Slot[]>(`${this.BASE_URL}/slots`);
  }
}
