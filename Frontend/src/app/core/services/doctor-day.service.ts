import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const BASE_URL = 'http://localhost:3232/api';

@Injectable({ providedIn: 'root' })
export class DoctorDayService {
  private base = `${BASE_URL}/doctor-day`;

  constructor(private http: HttpClient) {}

  assignDoctorToDay(payload: any): Observable<any> {
    return this.http.post<any>(this.base, payload);
  }

  getByDoctor(doctorId: number | string): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/doctor/${doctorId}`);
  }
}
