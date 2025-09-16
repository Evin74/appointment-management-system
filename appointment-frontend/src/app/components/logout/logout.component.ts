import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { AuthService } from '../../services/auth.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-logout',
  templateUrl: './logout.component.html',
  styleUrls: ['./logout.component.css'],
  standalone: true, // Add this
  imports: [ReactiveFormsModule, CommonModule], // Add these imports
})
export class LogoutComponent {
  showDialog = false;
  constructor(private authService: AuthService, private router: Router) {}
  openDialog(): void {
    this.showDialog = true;
  }
  onLogout(): void {
    this.authService.logout().subscribe(() => {
      this.router.navigate(['/login']); // Redirect to the login page after logout
    });
  }
  onCancel(): void {
    this.showDialog = false;
  }
}
