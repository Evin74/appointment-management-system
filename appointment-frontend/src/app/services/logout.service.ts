import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable } from 'rxjs';
@Injectable({
  providedIn: 'root',
})
export class AuthService {
  private apiUrl = 'https://api.example.com/logout'; // Replace with your API URL
  constructor(private http: HttpClient) {}
  logout(): Observable<any> {
    return this.http.post<any>(this.apiUrl, {});
  }
}
