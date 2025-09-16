import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class ListAppointmentService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  // Get all appointments
  getAppointments(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/appointments/`);
  }

  // Get all user appointments (appointments made by users)
  getUserAppointments(): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/user-appointments/`);
  }

  // Delete an appointment
  deleteAppointment(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/appointments/${id}/`);
  }

  // Delete a user appointment
  deleteUserAppointment(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/user-appointments/${id}/`);
  }

  // Get appointments by admin ID
  getAppointmentsByAdmin(adminId: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/user-appointments/?admin=${adminId}`
    );
  }

  // Get appointments by user ID
  getAppointmentsByUser(userId: number): Observable<any> {
    return this.http.get<any>(
      `${this.apiUrl}/user-appointments/?user=${userId}`
    );
  }
}
