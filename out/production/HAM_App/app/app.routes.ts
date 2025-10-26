import { Routes } from '@angular/router';

// Auth
import { LoginComponent } from './auth/login.component';
import { RegisterComponent } from './auth/register.component';

// Admin
import { AdminDashboardComponent } from './admin/admin-dashboard.component';
import { ManageDoctorsComponent } from './admin/manage-doctors.component';

// Doctor
import { DoctorDashboardComponent } from './doctor/doctor-dashboard.component';

// Patient
import { PatientDashboardComponent } from './patient/patient-dashboard.component';
import { BookAppointmentComponent } from './patient/book-appointment.component';

// Guards
import { AuthGuard } from './core/guards/auth.guard'; // functional guard

export const routes: Routes = [
  // Public (auth) routes
  { path: '', component: LoginComponent },
  { path: 'register', component: RegisterComponent },

  // Admin routes (protected)
  {
    path: 'admin',
    canActivate: [AuthGuard],
    children: [
      { path: '', component: AdminDashboardComponent },
      { path: 'doctors', component: ManageDoctorsComponent }
    ]
  },

  // Doctor routes (protected)
  {
    path: 'doctor',
    canActivate: [AuthGuard],
    component: DoctorDashboardComponent
  },

  // Patient routes (protected)
  {
    path: 'patient',
    canActivate: [AuthGuard],
    children: [
      { path: '', component: PatientDashboardComponent },
      { path: 'book', component: BookAppointmentComponent }
    ]
  },

  // Fallback route
  { path: '**', redirectTo: '' }
];
