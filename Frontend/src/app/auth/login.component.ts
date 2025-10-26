import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ApiService } from '../core/services/api.service';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  email = '';
  password = '';
  role: 'patient' | 'doctor' | 'admin' = 'patient';

  constructor(private router: Router, private api: ApiService) {}

  login() {
    if (!this.email || !this.password) {
      alert('Please fill in all fields.');
      return;
    }

    this.api.login({ email: this.email, password: this.password, role: this.role })
      .subscribe({
        next: res => {
          const token = res?.token ?? '';
          const resolvedRoleRaw = (res?.role as string | undefined) || this.role;
          const resolvedRole = resolvedRoleRaw?.toLowerCase();

          if (token) {
            localStorage.setItem('token', token);
          }
          if (resolvedRole) {
            localStorage.setItem('role', resolvedRole);
          }
          localStorage.setItem('user', JSON.stringify(res ?? {}));

          this.redirectByRole(resolvedRole);
        },
        error: () => {
          alert('Login failed — please check your credentials.');
        }
      });
  }

  private redirectByRole(role: string | null | undefined) {
    if (role === 'admin') {
      this.router.navigate(['/admin']);
    } else if (role === 'doctor') {
      this.router.navigate(['/doctor']);
    } else {
      this.router.navigate(['/patient']);
    }
  }
}
