import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { RouterModule, Router } from '@angular/router';
import { ApiService } from '../core/services/api.service';

@Component({
  selector: 'app-register',
  standalone: true,
  imports: [CommonModule, FormsModule, RouterModule],
  templateUrl: './register.component.html',
  styleUrls: ['./register.component.css']
})
export class RegisterComponent {
  name = '';
  email = '';
  password = '';
  role = 'patient';

  constructor(private api: ApiService, private router: Router) {}

  register() {
    this.api.register({ name: this.name, email: this.email, password: this.password, role: this.role })
      .subscribe({
        next: res => {
          alert('Registered successfully!');
          this.router.navigate(['/']);
        },
        error: err => {
          alert('Registration failed — please check backend integration.');
          this.router.navigate(['/']);
        }
      });
  }
}
