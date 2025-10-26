import { bootstrapApplication } from '@angular/platform-browser';
import { importProvidersFrom } from '@angular/core';
import {
  provideHttpClient,
  withInterceptors
} from '@angular/common/http';
import { FormsModule, ReactiveFormsModule } from '@angular/forms';
import { provideRouter } from '@angular/router';

// Root component
import { AppComponent } from './app/app.component';

// App routes
import { routes } from './app/app.routes';

// Services
import { ApiService } from './app/core/services/api.service';
import { authInterceptor } from './app/core/interceptors/jwt.interceptor'; // ✅ Import your interceptor

bootstrapApplication(AppComponent, {
  providers: [
    // Import standard Angular modules
    importProvidersFrom(FormsModule, ReactiveFormsModule),

    // ✅ Provide HttpClient with interceptors
    provideHttpClient(withInterceptors([authInterceptor])),

    // Provide routing
    provideRouter(routes),

    // Provide services
    ApiService
  ]
}).catch(err => console.error(err));
