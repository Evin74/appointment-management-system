import { Routes } from '@angular/router';
import { LoginComponent } from './auth/login/login.component';
import { RegisterComponent } from './auth/register/register.component';
import { AppointmentListComponent } from './components/list-appointment/list_appointment.component';
import { ScheduleAppointmentComponent } from './components/schedule-appointment/schedule_appointment.component';
import { EditAppointmentComponent } from './components/manage-appointment/manage_appointment.component';
import { SettingsAppointmentComponent } from './components/settings/settings.component';

export const routes: Routes = [
  { path: '', redirectTo: '/register', pathMatch: 'full' }, // Default route redirects to login
  { path: 'login', component: LoginComponent },
  { path: 'register', component: RegisterComponent },
  { path: 'status', component: AppointmentListComponent },
  { path: 'schedule', component: ScheduleAppointmentComponent },
  { path: 'manage', component: EditAppointmentComponent },
  { path: 'settings', component: SettingsAppointmentComponent },
  { path: '**', redirectTo: '/login' }, // Wildcard route for 404 cases
];
