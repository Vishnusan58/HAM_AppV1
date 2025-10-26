import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { ApiService } from '../core/services/api.service';
import { AppointmentBookingRequest } from '../core/models/appointment-booking-request.model';
import { Doctor } from '../core/models/doctor.model';
import { Slot } from '../core/models/slot.model';

@Component({
  selector: 'app-book-appointment',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './book-appointment.component.html',
  styleUrls: ['./book-appointment.component.css']
})
export class BookAppointmentComponent implements OnInit {
  doctors: Doctor[] = [];
  selectedDoctorId = '';
  availableSlots: Slot[] = [];
  selectedSlotId = '';
  allSlots: Slot[] = [];
  form: AppointmentBookingRequest = {
    patientName: '',
    patientAge: 0,
    patientGender: 'MALE',
    patientPhone: '',
    doctorSpecialization: '',
    appointmentDate: ''
  };

  constructor(private api: ApiService, private router: Router) {}

  ngOnInit(): void {
    this.prefillPatientName();
    this.loadAllSlots();
    this.api.getDoctors().subscribe({
      next: (res) => this.doctors = res || [],
      error: () => alert('Unable to load doctors. Please ensure the backend is running.')
    });
  }

  book(): void {
    if (!this.isFormValid()) {
      return;
    }

    const payload: AppointmentBookingRequest & { preferredSlotId?: number } = {
      ...this.form,
      preferredSlotId: this.selectedSlotId ? Number(this.selectedSlotId) : undefined
    };

    this.api.bookAppointment(payload).subscribe({
      next: () => {
        alert('Appointment booked successfully!');
        this.router.navigate(['/patient'], { state: { refresh: true } });
      },
      error: (err) => {
        const backendMsg = err?.error?.message || err?.error?.error || err?.message;
        const finalMsg = backendMsg ? `Booking failed: ${backendMsg}` : 'Booking failed — please ensure backend is running and details are correct.';
        alert(finalMsg);
      }
    });
  }

  onDoctorChange(doctorId: string): void {
    this.selectedDoctorId = doctorId;
    const doctor = this.doctors.find(d => `${d.doctorId}` === doctorId);
    if (!doctor) {
      this.form.doctorSpecialization = '';
      return;
    }

    const specialization = doctor.specialization
      || (typeof doctor.doctorSpecialization === 'string' ? doctor.doctorSpecialization : doctor.doctorSpecialization?.specializationName)
      || '';

    this.form.doctorSpecialization = specialization;
    this.refreshAvailableSlots();
  }

  private prefillPatientName(): void {
    const storedUser = localStorage.getItem('user');
    if (!storedUser) {
      return;
    }

    try {
      const parsed = JSON.parse(storedUser);
      if (parsed?.name) {
        this.form.patientName = parsed.name;
      }
    } catch {
      // Ignore malformed JSON
    }
  }

  private isFormValid(): boolean {
    if (!this.form.patientName?.trim()) {
      alert('Patient name is required.');
      return false;
    }

    if (!this.form.patientAge || this.form.patientAge <= 0) {
      alert('Patient age must be a positive number.');
      return false;
    }

    if (!this.form.patientPhone?.trim()) {
      alert('Patient phone is required.');
      return false;
    }

    if (!this.form.doctorSpecialization) {
      alert('Please select a doctor.');
      return false;
    }

    if (!this.form.appointmentDate) {
      alert('Please choose an appointment date.');
      return false;
    }

    if (!this.selectedSlotId) {
      alert('Please select a slot time.');
      return false;
    }

    return true;
  }

  refreshAvailableSlots(): void {
    if (!this.form.appointmentDate || !this.form.doctorSpecialization) {
      this.availableSlots = [...this.allSlots];
      this.selectedSlotId = '';
      return;
    }

    const dayName = this.getDayName(this.form.appointmentDate);
    this.api.getAvailableSlots(dayName, this.form.doctorSpecialization).subscribe({
      next: (slots) => {
        this.availableSlots = slots && slots.length ? slots : [...this.allSlots];
        // reset selection if previous selection no longer present
        if (!this.availableSlots.some(s => `${s.slotId}` === this.selectedSlotId)) {
          this.selectedSlotId = '';
        }
      },
      error: () => {
        this.availableSlots = [...this.allSlots];
        this.selectedSlotId = '';
      }
    });
  }

  private getDayName(dateStr: string): string {
    // dateStr expected in YYYY-MM-DD
    const [year, month, day] = dateStr.split('-').map(Number);
    const date = new Date(Date.UTC(year, month - 1, day));
    const days = ['SUNDAY','MONDAY','TUESDAY','WEDNESDAY','THURSDAY','FRIDAY','SATURDAY'];
    return days[date.getUTCDay()];
  }

  private loadAllSlots(): void {
    this.api.getAllSlots().subscribe({
      next: (slots) => {
        this.allSlots = slots || [];
        if (!this.availableSlots.length && this.allSlots.length) {
          this.availableSlots = [...this.allSlots];
        }
      },
      error: () => {
        this.allSlots = [];
        if (!this.availableSlots.length) {
          this.availableSlots = [];
        }
      }
    });
  }
}
