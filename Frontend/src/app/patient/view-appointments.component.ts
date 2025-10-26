import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../core/services/appointment.service';
import { Appointment } from '../core/models/appointment.model';
import { ApiService } from '../core/services/api.service';
import { Slot } from '../core/models/slot.model';

@Component({
  selector: 'app-view-appointments',
  templateUrl: './view-appointments.component.html',
  styleUrls: ['./view-appointments.component.css']
})
export class ViewAppointmentsComponent implements OnInit {
  appointments: Appointment[] = [];
  filteredAppointments: Appointment[] = [];
  loading = false;
  errorMessage = '';
  private patientName = '';
  private slotTimeMap = new Map<number, string>();

  constructor(private appointmentService: AppointmentService, private api: ApiService) {}

  ngOnInit(): void {
    this.patientName = this.getLoggedInPatientName();
    this.loadSlots();
    this.fetchAppointments();
  }

  fetchAppointments(): void {
    this.loading = true;
    this.appointmentService.getAllAppointments().subscribe({
      next: (data) => {
        this.appointments = data;
        this.applyFilter();
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load appointments.';
        console.error(err);
        this.loading = false;
      }
    });
  }

  private applyFilter(): void {
    if (!this.patientName) {
      this.filteredAppointments = [...this.appointments];
      return;
    }

    const nameLower = this.patientName.toLowerCase();
    this.filteredAppointments = this.appointments.filter(appt =>
      appt.patientName?.toLowerCase() === nameLower
    );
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
      error: () => this.slotTimeMap.clear()
    });
  }
}
