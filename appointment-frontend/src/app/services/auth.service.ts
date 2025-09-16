import { Injectable, inject } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private http = inject(HttpClient);
  private apiUrl = 'http://127.0.0.1:8000/api'; // Your Django API URL

  // Register admin
  register(adminData: any): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });
    return this.http.post(`${this.apiUrl}/admin/register/`, adminData, {
      headers,
    });
  }

  // Login admin
  login(credentials: any): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });
    return this.http.post(`${this.apiUrl}/admin/login/`, credentials, {
      headers,
    });
  }

  // Logout admin
  logout(adminId?: number): Observable<any> {
    const headers = new HttpHeaders({
      'Content-Type': 'application/json',
    });
    const body = adminId ? { admin_id: adminId } : {};
    return this.http.post(`${this.apiUrl}/admin/logout/`, body, { headers });
  }

  // Get all admins
  getAllAdmins(): Observable<any> {
    return this.http.get(`${this.apiUrl}/admins/`);
  }

  // Get single admin
  getAdmin(id: number): Observable<any> {
    return this.http.get(`${this.apiUrl}/admins/${id}/`);
  }

  // Check if user is logged in
  isLoggedIn(): boolean {
    return (
      !!localStorage.getItem('admin_token') ||
      !!localStorage.getItem('admin_id')
    );
  }

  // Save admin data after successful login
  saveAdminData(adminData: any): void {
    localStorage.setItem('admin_id', adminData.admin_id.toString());
    localStorage.setItem('admin_name', adminData.name);
    localStorage.setItem('admin_email', adminData.email);
    if (adminData.job_id) {
      localStorage.setItem('admin_job_id', adminData.job_id.toString());
    }
  }

  // Get admin data
  getAdminData(): any {
    return {
      admin_id: localStorage.getItem('admin_id'),
      name: localStorage.getItem('admin_name'),
      email: localStorage.getItem('admin_email'),
      job_id: localStorage.getItem('admin_job_id'),
    };
  }

  // Remove admin data (call this during logout)
  removeAdminData(): void {
    localStorage.removeItem('admin_id');
    localStorage.removeItem('admin_name');
    localStorage.removeItem('admin_email');
    localStorage.removeItem('admin_job_id');
    localStorage.removeItem('admin_token');
  }

  // Get admin ID
  getAdminId(): number | null {
    const id = localStorage.getItem('admin_id');
    return id ? parseInt(id) : null;
  }
}
