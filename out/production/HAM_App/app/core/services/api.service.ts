import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, of } from 'rxjs';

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
  getDoctors(): Observable<any[]> {
    return this.http.get<any[]>(`${this.BASE_URL}/doctors`);
  }

  addDoctor(payload: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/doctors`, payload);
  }

  deleteDoctor(id: any): Observable<any> {
    return this.http.delete(`${this.BASE_URL}/doctors/${id}`);
  }

  // Appointments
  bookAppointment(payload: any): Observable<any> {
    return this.http.post(`${this.BASE_URL}/appointments`, payload);
  }

  // <-- NEW METHOD
  getAppointments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.BASE_URL}/appointments`);
  }
}

