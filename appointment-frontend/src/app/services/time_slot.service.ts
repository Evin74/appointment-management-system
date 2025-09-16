import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class TimeSlotService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  // Get all time slots
  getTimeSlots(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/time-slots/`);
  }

  // Get single time slot by ID
  getTimeSlot(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/time-slots/${id}/`);
  }

  // Create new time slot
  createTimeSlot(timeSlotData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/time-slots/`, timeSlotData);
  }

  // Update time slot
  updateTimeSlot(id: number, timeSlotData: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/time-slots/${id}/`, timeSlotData);
  }

  // Delete time slot
  deleteTimeSlot(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/time-slots/${id}/`);
  }

  // Get time slots by admin ID
  getTimeSlotsByAdmin(adminId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/time-slots/?admin=${adminId}`);
  }

  // Get time slots by date
  getTimeSlotsByDate(date: string): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/time-slots/?slot_date=${date}`);
  }

  // Get time slots by admin and date
  getTimeSlotsByAdminAndDate(adminId: number, date: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/time-slots/?admin=${adminId}&slot_date=${date}`
    );
  }

  // Get available time slots (you might need to implement this logic)
  getAvailableTimeSlots(adminId: number, date: string): Observable<any[]> {
    return this.http.get<any[]>(
      `${this.apiUrl}/time-slots/?admin=${adminId}&slot_date=${date}`
    );
  }
}
