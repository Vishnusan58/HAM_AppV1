import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SpecializationFee } from '../models/specialization-fee.model';

const BASE_URL = 'http://localhost:3232/api';

@Injectable({ providedIn: 'root' })
export class SpecializationFeeService {
  private base = `${BASE_URL}/specialization-fees`;

  constructor(private http: HttpClient) {}

  getAll(): Observable<SpecializationFee[]> {
    return this.http.get<SpecializationFee[]>(this.base);
  }

  getBySpecialization(specialization: string): Observable<SpecializationFee> {
    return this.http.get<SpecializationFee>(`${this.base}/${encodeURIComponent(specialization)}`);
  }

  create(payload: Partial<SpecializationFee>): Observable<SpecializationFee> {
    return this.http.post<SpecializationFee>(this.base, payload);
  }

  update(specialization: string, payload: Partial<SpecializationFee>): Observable<SpecializationFee> {
    return this.http.put<SpecializationFee>(`${this.base}/${encodeURIComponent(specialization)}`, payload);
  }
}
