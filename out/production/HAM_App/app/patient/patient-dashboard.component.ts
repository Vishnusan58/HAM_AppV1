import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { ApiService } from '../core/services/api.service';


@Component({
  selector: 'app-patient-dashboard',
  standalone: true,  // ✅ Mark as standalone
  imports: [CommonModule, FormsModule,RouterModule],  // ✅ Required modules
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.css']
})
export class PatientDashboardComponent implements OnInit {
  appointments: any[] = [];

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit() {
    this.loadAppointments();

    // Refresh if navigation state requests it
    const navState = this.router.getCurrentNavigation()?.extras.state as any;
    if (navState?.refresh) {
      this.loadAppointments();
    }
  }

  loadAppointments() {
    this.api.getAppointments().subscribe({
      next: res => this.appointments = res || [],
      error: err => console.error('Failed to load appointments', err)
    });
  }
}
