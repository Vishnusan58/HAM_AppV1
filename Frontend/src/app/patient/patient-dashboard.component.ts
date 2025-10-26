import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ApiService } from '../core/services/api.service';
import { Appointment } from '../core/models/appointment.model';
import { Slot } from '../core/models/slot.model';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.css']
})
export class PatientDashboardComponent implements OnInit {
  appointments: Appointment[] = [];
  filteredAppointments: Appointment[] = [];
  loading = false;
  errorMessage = '';
  private patientName = '';
  private slotTimeMap = new Map<number, string>();
  private readonly sampleAppointments: Appointment[] = [
    {
      doctorName: 'Dr. Maya Patel',
      specialization: 'Cardiology',
      appointmentDate: new Date().toISOString(),
      status: 'Scheduled'
    },
    {
      doctorName: 'Dr. Arjun Mehta',
      specialization: 'Dermatology',
      appointmentDate: new Date(Date.now() + 86400000).toISOString(),
      status: 'Scheduled'
    }
  ];

  // Medical Records
  medicalRecords: Array<{
    recordId: number;
    appointmentId: number;
    doctorName: string;
    diagnosisDetails: string;
    diagnosisDate: string;
  }> = [];

  // Bills
  bills: Array<{
    billId: number;
    appointmentId: number;
    doctorName: string;
    specialization: string;
    consultationFee: number;
    billDate: string;
    status: 'Paid' | 'Pending';
  }> = [];

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.patientName = this.getLoggedInPatientName();
    this.loadSlots();
    this.loadAppointments();
    this.loadMedicalRecords();
    this.loadBills();

    const navState = this.router.getCurrentNavigation()?.extras.state as { refresh?: boolean } | undefined;
    if (navState?.refresh) {
      this.loadAppointments();
      this.loadMedicalRecords();
      this.loadBills();
    }
  }

  private loadAppointments(): void {
    this.loading = true;
    this.api.getAppointments().subscribe({
      next: (res) => {
        this.appointments = res || [];
        this.applyPatientFilter();
        this.loading = false;
      },
      error: () => {
        this.errorMessage = 'Failed to load appointments.';
        this.loading = false;
      }
    });
  }

  private applyPatientFilter(): void {
    if (!this.patientName) {
      this.filteredAppointments = this.useSampleIfEmpty(this.appointments);
      return;
    }

    const nameLower = this.patientName.toLowerCase();
    const filtered = this.appointments.filter(appt =>
      appt.patientName?.toLowerCase() === nameLower
    );
    this.filteredAppointments = this.useSampleIfEmpty(filtered);
  }

  slotTimeFor(slotId?: number): string {
    if (!slotId) return '';
    return this.slotTimeMap.get(slotId) || '';
  }

  private loadSlots(): void {
    this.api.getAllSlots().subscribe({
      next: (slots: Slot[]) => {
        this.slotTimeMap.clear();
        for (const s of slots) {
          this.slotTimeMap.set(s.slotId, s.slotTime);
        }
      },
      error: () => {
        this.slotTimeMap.clear();
      }
    });
  }

  private useSampleIfEmpty(list: Appointment[]): Appointment[] {
    return list.length > 0 ? [...list] : [...this.sampleAppointments];
  }

  private getLoggedInPatientName(): string {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      return '';
    }

    try {
      const parsed = JSON.parse(storedUser);
      return (parsed?.name as string | undefined) ?? '';
    } catch {
      return '';
    }
  }

  private loadMedicalRecords(): void {
    // Mock medical records - in production, call API: this.api.getMedicalRecords()
    this.medicalRecords = [
      {
        recordId: 1,
        appointmentId: 1,
        doctorName: 'Dr. Mehta',
        diagnosisDetails: 'Patient complained of chest pain. ECG and blood tests suggested mild cardiac arrhythmia. Prescribed medication and follow-up in 2 weeks.',
        diagnosisDate: '2025-09-10'
      },
      {
        recordId: 2,
        appointmentId: 2,
        doctorName: 'Dr. Sinha',
        diagnosisDetails: 'Patient reported skin rash and itching. Diagnosed as eczema. Prescribed topical ointment and recommended allergy testing.',
        diagnosisDate: '2025-09-11'
      }
    ];
  }

  private loadBills(): void {
    // Mock bills - in production, call API: this.api.getBills()
    this.bills = [
      {
        billId: 1,
        appointmentId: 1,
        doctorName: 'Dr. Mehta',
        specialization: 'Cardiologist',
        consultationFee: 1500.00,
        billDate: '2025-09-10',
        status: 'Paid'
      },
      {
        billId: 2,
        appointmentId: 2,
        doctorName: 'Dr. Sinha',
        specialization: 'Dermatologist',
        consultationFee: 800.00,
        billDate: '2025-09-11',
        status: 'Pending'
      },
      {
        billId: 3,
        appointmentId: 3,
        doctorName: 'Dr. Rao',
        specialization: 'Orthopedic',
        consultationFee: 1200.00,
        billDate: '2025-09-12',
        status: 'Paid'
      }
    ];
  }
}
