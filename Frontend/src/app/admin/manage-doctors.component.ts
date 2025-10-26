import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule } from '@angular/router';
import { ApiService } from '../core/services/api.service';

@Component({
  selector: 'app-manage-doctors',
  standalone: true, // ✅ Mark as standalone
  imports: [CommonModule, FormsModule, RouterModule], // ✅ Required modules
  templateUrl: './manage-doctors.component.html',
  styleUrls: ['./manage-doctors.component.css']
})
export class ManageDoctorsComponent implements OnInit {
  doctors: any[] = [];
  newDoctor = { name: '', specialization: '' };

  constructor(private api: ApiService) {}

  ngOnInit() {
    this.loadDoctors();
  }

  loadDoctors() {
    this.api.getDoctors().subscribe({
      next: res => this.doctors = res || [],
      error: err => console.error('Failed to load doctors', err)
    });
  }

  addDoctor() {
    if (!this.newDoctor.name || !this.newDoctor.specialization) {
      alert('Please enter name and specialization');
      return;
    }

    this.api.addDoctor(this.newDoctor).subscribe({
      next: r => {
        alert('Doctor added successfully!');
        this.newDoctor = { name: '', specialization: '' };
        this.loadDoctors();
      },
      error: e => alert('Failed to add doctor')
    });
  }

  deleteDoctor(id: any) {
    if (!confirm('Are you sure you want to delete this doctor?')) return;

    this.api.deleteDoctor(id).subscribe({
      next: r => {
        alert('Doctor deleted!');
        this.loadDoctors();
      },
      error: e => alert('Failed to delete doctor')
    });
  }
}
