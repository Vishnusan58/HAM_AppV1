import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';

@Component({
  selector: 'app-doctor-dashboard',
  standalone: true, // ✅ Mark as standalone
  imports: [CommonModule, FormsModule, RouterModule], // ✅ Required modules
  templateUrl: './doctor-dashboard.component.html',
  styleUrls: ['./doctor-dashboard.component.css']
})
export class DoctorDashboardComponent implements OnInit {
  // Mock upcoming appointments (would usually come from backend)
  upcomingAppointments: Array<{
    appointmentId: number;
    patientName: string;
    specialization: string;
    date: string; // YYYY-MM-DD
    time: string; // e.g., 09:30-10:00 AM
    status: 'BOOKED' | 'CANCELLED' | 'CLOSED';
  }> = [];

  // Simple medical records list captured from the form below
  medicalRecords: Array<{
    recordId: number;
    appointmentId: number;
    patientName: string;
    diagnosisDetails: string;
    timestamp: string; // ISO string
  }> = [];

  // Form model for adding a medical record
  recordForm: {
    appointmentId: number | null;
    diagnosisDetails: string;
  } = {
    appointmentId: null,
    diagnosisDetails: ''
  };

  ngOnInit(): void {
    // Seed some demo upcoming appointments
    this.upcomingAppointments = [
      { appointmentId: 101, patientName: 'Neha Sharma', specialization: 'Cardiologist', date: '2025-10-30', time: '09:00-09:30 AM', status: 'BOOKED' },
      { appointmentId: 102, patientName: 'Raj Kumar', specialization: 'Dermatologist', date: '2025-10-30', time: '09:30-10:00 AM', status: 'BOOKED' },
      { appointmentId: 103, patientName: 'Anjali Verma', specialization: 'Orthopedic',   date: '2025-10-31', time: '10:00-10:30 AM', status: 'BOOKED' },
      { appointmentId: 104, patientName: 'Vishnu S',   specialization: 'Cardiologist', date: '2025-11-01', time: '09:30-10:00 AM', status: 'BOOKED' }
    ];
  }

  getAppointmentLabel(apptId: number | ''): string {
    if (apptId === '') return '';
    const appt = this.upcomingAppointments.find(a => a.appointmentId === apptId);
    return appt ? `${appt.patientName} — ${appt.date} (${appt.time})` : `${apptId}`;
  }

  addMedicalRecord(): void {
    // Basic validation
    if (this.recordForm.appointmentId == null) {
      alert('Please select an appointment.');
      return;
    }
    if (!this.recordForm.diagnosisDetails.trim()) {
      alert('Please enter diagnosis details.');
      return;
    }

    const apptId = Number(this.recordForm.appointmentId);
    const appt = this.upcomingAppointments.find(a => a.appointmentId === apptId);
    if (!appt) {
      alert('Selected appointment not found.');
      return;
    }

  const newRecordId = (this.medicalRecords.length ? Math.max(...this.medicalRecords.map(r => r.recordId)) : 2000) + 1;
    const nowIso = new Date().toISOString();
    this.medicalRecords.push({
      recordId: newRecordId,
      appointmentId: appt.appointmentId,
      patientName: appt.patientName,
      diagnosisDetails: this.recordForm.diagnosisDetails.trim(),
      timestamp: nowIso
    });

    // Clear form
  this.recordForm.appointmentId = null;
    this.recordForm.diagnosisDetails = '';

    alert('Medical record saved (demo).');
  }

  cancelAppointment(appointmentId: number): void {
    const appt = this.upcomingAppointments.find(a => a.appointmentId === appointmentId);
    if (!appt) {
      alert('Appointment not found.');
      return;
    }

    const confirmed = confirm(`Are you sure you want to cancel the appointment for ${appt.patientName} on ${appt.date}?`);
    if (!confirmed) {
      return;
    }

    // In production, call API: this.api.cancelAppointmentByDoctor(appointmentId)
    appt.status = 'CANCELLED';
    alert(`Appointment #${appointmentId} has been cancelled.`);
  }
}
