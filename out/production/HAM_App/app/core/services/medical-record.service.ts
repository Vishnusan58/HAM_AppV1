import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError } from 'rxjs';
import { catchError } from 'rxjs/operators';
import { MedicalRecord } from '../models/medical-record.model';

@Injectable({
  providedIn: 'root'
})
export class MedicalRecordService {
  private baseUrl = 'http://localhost:8080/api/medical-records';

  constructor(private http: HttpClient) {}

  getAllRecords(): Observable<MedicalRecord[]> {
    return this.http.get<MedicalRecord[]>(this.baseUrl)
      .pipe(catchError(this.handleError));
  }

  getRecordById(id: number): Observable<MedicalRecord> {
    return this.http.get<MedicalRecord>(`${this.baseUrl}/${id}`)
      .pipe(catchError(this.handleError));
  }

  createRecord(record: MedicalRecord): Observable<MedicalRecord> {
    return this.http.post<MedicalRecord>(this.baseUrl, record)
      .pipe(catchError(this.handleError));
  }

  private handleError(error: any) {
    console.error('MedicalRecordService error:', error);
    return throwError(() => error);
  }
}
