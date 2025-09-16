import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AppointmentService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  // Create a new appointment
  scheduleAppointment(appointmentData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/appointments/`, appointmentData);
  }

  // Get all appointments
  getAppointments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/appointments/`);
  }

  // Get a single appointment by ID
  getAppointment(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/appointments/${id}/`);
  }

  // Update an existing appointment
  updateAppointment(id: number, appointmentData: any): Observable<any> {
    return this.http.put<any>(
      `${this.apiUrl}/appointments/${id}/`,
      appointmentData
    );
  }

  // Delete an appointment
  deleteAppointment(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/appointments/${id}/`);
  }

  // Get user appointments
  getUserAppointments(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/user-appointments/`);
  }

  // Create user appointment
  createUserAppointment(userAppointmentData: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/user-appointments/`,
      userAppointmentData
    );
  }

  // Get single user appointment
  getUserAppointment(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/user-appointments/${id}/`);
  }

  // Update user appointment
  updateUserAppointment(id: number, userAppointmentData: any): Observable<any> {
    return this.http.put<any>(
      `${this.apiUrl}/user-appointments/${id}/`,
      userAppointmentData
    );
  }

  // Delete user appointment
  deleteUserAppointment(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/user-appointments/${id}/`);
  }
}
