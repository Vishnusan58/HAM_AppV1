import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { ApiService } from '../core/services/api.service';

@Component({
  selector: 'app-book-appointment',
  standalone: true, // âœ… Mark as standalone
  imports: [CommonModule, FormsModule, RouterModule], // âœ… Required modules
  templateUrl: './book-appointment.component.html',
  styleUrls: ['./book-appointment.component.css']
})
export class BookAppointmentComponent implements OnInit {
  doctors: any[] = [];
  doctorId = '';
  datetime = '';

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit() {
    this.api.getDoctors().subscribe(res => this.doctors = res || []);
  }

  book() {
    if (!this.doctorId || !this.datetime) {
      alert('Please select doctor and date/time');
      return;
    }

    this.api.bookAppointment({ doctorId: this.doctorId, datetime: this.datetime }).subscribe({
      next: r => {
        alert('Appointment booked successfully!');
        // Navigate back to dashboard
        this.router.navigate(['/patient']);
      },
      error: e => alert('Booking failed â€” ensure backend endpoints exist')
    });
  }
}
