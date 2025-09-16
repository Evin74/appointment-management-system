import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ManageAppointmentService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  // Get single appointment by ID
  getAppointment(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/appointments/${id}/`);
  }

  // Update appointment
  updateAppointment(id: number, appointmentData: any): Observable<any> {
    return this.http.put<any>(
      `${this.apiUrl}/appointments/${id}/`,
      appointmentData
    );
  }

  // Get single user appointment by ID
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

  // Create new appointment
  createAppointment(appointmentData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/appointments/`, appointmentData);
  }

  // Create new user appointment
  createUserAppointment(userAppointmentData: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/user-appointments/`,
      userAppointmentData
    );
  }

  // Get all appointments for management
  getAllAppointments(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/appointments/`);
  }

  // Get all user appointments for management
  getAllUserAppointments(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/user-appointments/`);
  }

  // Delete appointment
  deleteAppointment(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/appointments/${id}/`);
  }

  // Delete user appointment
  deleteUserAppointment(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/user-appointments/${id}/`);
  }
}
