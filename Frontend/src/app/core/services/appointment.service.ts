import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { Appointment } from '../models/appointment.model';
import { AppointmentBookingRequest } from '../models/appointment-booking-request.model';

@Injectable({
  providedIn: 'root'
})
export class AppointmentService {
  private baseUrl = 'http://localhost:3232/appointments';

  constructor(private http: HttpClient) {}

  getAllAppointments(): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(this.baseUrl)
      .pipe(catchError(this.handleError));
  }

  getAppointmentsByPatient(patientId: number): Observable<Appointment[]> {
    return this.http.get<Appointment[]>(`${this.baseUrl}/patient/${patientId}`)
      .pipe(catchError(this.handleError));
  }

  bookAppointment(request: AppointmentBookingRequest): Observable<Appointment> {
    return this.http.post<Appointment>(`${this.baseUrl}/book`, request)
      .pipe(catchError(this.handleError));
  }

  updateAppointment(id: number, appointment: Appointment): Observable<Appointment> {
    return this.http.put<Appointment>(`${this.baseUrl}/${id}`, appointment)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: any) {
    console.error('AppointmentService error:', error);
    return throwError(() => error);
  }
}
