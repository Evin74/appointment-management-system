import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class UserSettingsService {
  private apiUrl = 'http://127.0.0.1:8000/api';

  constructor(private http: HttpClient) {}

  // Get all user settings
  getAllUserSettings(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/user-settings/`);
  }

  // Get user settings by ID
  getUserSettings(id: number): Observable<any> {
    return this.http.get<any>(`${this.apiUrl}/user-settings/${id}/`);
  }

  // Create user settings
  createUserSettings(userSettingsData: any): Observable<any> {
    return this.http.post<any>(
      `${this.apiUrl}/user-settings/`,
      userSettingsData
    );
  }

  // Update user settings
  updateUserSettings(id: number, userSettingsData: any): Observable<any> {
    return this.http.put<any>(
      `${this.apiUrl}/user-settings/${id}/`,
      userSettingsData
    );
  }

  // Delete user settings
  deleteUserSettings(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/user-settings/${id}/`);
  }

  // Get user settings by user ID
  getUserSettingsByUserId(userId: number): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/user-settings/?user=${userId}`);
  }

  // Update user login status
  updateLoginStatus(id: number, isLoggedIn: boolean): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/user-settings/${id}/`, {
      is_loggon: isLoggedIn,
      last_login: new Date().toISOString(),
    });
  }

  // Get all users (for admin to manage user settings)
  getAllUsers(): Observable<any[]> {
    return this.http.get<any[]>(`${this.apiUrl}/users/`);
  }

  // Create new user (for admin)
  createUser(userData: any): Observable<any> {
    return this.http.post<any>(`${this.apiUrl}/users/`, userData);
  }

  // Update user (for admin)
  updateUser(id: number, userData: any): Observable<any> {
    return this.http.put<any>(`${this.apiUrl}/users/${id}/`, userData);
  }

  // Delete user (for admin)
  deleteUser(id: number): Observable<any> {
    return this.http.delete<any>(`${this.apiUrl}/users/${id}/`);
  }
}
