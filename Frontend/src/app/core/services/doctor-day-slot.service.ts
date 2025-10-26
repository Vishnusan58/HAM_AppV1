import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

const BASE_URL = 'http://localhost:3232/api';

@Injectable({ providedIn: 'root' })
export class DoctorDaySlotService {
  private base = `${BASE_URL}/doctor-day-slot`;

  constructor(private http: HttpClient) {}

  create(payload: any): Observable<any> {
    return this.http.post<any>(this.base, payload);
  }

  getByDoctorDay(doctorDayId: number | string): Observable<any[]> {
    return this.http.get<any[]>(`${this.base}/doctor-day/${doctorDayId}`);
  }

  delete(id: number | string): Observable<void> {
    return this.http.delete<void>(`${this.base}/${id}`);
  }
}
