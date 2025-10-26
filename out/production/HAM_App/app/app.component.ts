import { Component } from '@angular/core';
import { RouterModule } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterModule],
  template: `<div class="container">
               <h1>Medical App</h1>
               <router-outlet></router-outlet>
             </div>`
})
export class AppComponent {}

