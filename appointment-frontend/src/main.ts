import { bootstrapApplication } from '@angular/platform-browser';
import { provideHttpClient } from '@angular/common/http'; // Add this import
import { provideRouter } from '@angular/router';

import { App } from './app/app';
import { routes } from './app/app.routes'; // or wherever your routes are

bootstrapApplication(App, {
  providers: [
    provideHttpClient(), // Add this provider
    provideRouter(routes),
    // other providers
  ],
});
