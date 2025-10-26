import { Component, OnInit } from '@angular/core';
import { MedicalRecordService } from '../services/medical-record.service';
import { MedicalRecord } from '../models/medical-record.model';

@Component({
  selector: 'app-medical-records',
  templateUrl: './medical-records.component.html',
  styleUrls: ['./medical-records.component.scss']
})
export class MedicalRecordsComponent implements OnInit {
  records: MedicalRecord[] = [];
  loading = false;
  errorMessage = '';

  constructor(private medicalRecordService: MedicalRecordService) {}

  ngOnInit(): void {
    this.fetchRecords();
  }

  fetchRecords(): void {
    this.loading = true;
    this.medicalRecordService.getAllRecords().subscribe({
      next: (data) => {
        this.records = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load medical records.';
        console.error(err);
        this.loading = false;
      }
    });
  }
}
