import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../core/services/appointment.service';
import { Appointment } from '../core/models/appointment.model';

@Component({
  selector: 'app-view-appointments',
  templateUrl: './view-appointments.component.html',
  styleUrls: ['./view-appointments.component.scss']
})
export class ViewAppointmentsComponent implements OnInit {
  appointments: Appointment[] = [];
  loading = false;
  errorMessage = '';

  constructor(private appointmentService: AppointmentService) {}

  ngOnInit(): void {
    this.fetchAppointments();
  }

  fetchAppointments(): void {
    this.loading = true;
    this.appointmentService.getAllAppointments().subscribe({
      next: (data) => {
        this.appointments = data;
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = 'Failed to load appointments.';
        console.error(err);
        this.loading = false;
      }
    });
  }
}
