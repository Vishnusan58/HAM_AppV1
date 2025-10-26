import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../core/services/api.service'; // adjust path as needed

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule,RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  role = 'patient';

  constructor(private router: Router, private api: ApiService) {}

  login() {
    if (!this.email || !this.password) {
      alert('Please fill in all fields.');
      return;
    }

    this.api.login({ email: this.email, password: this.password, role: this.role })
      .subscribe({
        next: res => {
          localStorage.setItem('user', JSON.stringify(res));
          this.redirectByRole();
        },
        error: err => {
          alert('Login failed — using demo redirect');
          this.redirectByRole();
        }
      });
  }

  private redirectByRole() {
    if (this.role === 'admin') this.router.navigate(['/admin']);
    else if (this.role === 'doctor') this.router.navigate(['/doctor']);
    else this.router.navigate(['/patient']);
  }
}

