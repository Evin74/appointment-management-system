import { Component, OnInit } from '@angular/core';
import { AppointmentService } from '../../services/appointment.service';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

// Define the Appointment interface for type safety
export interface Appointment {
  id: number;
  dateTime: string | Date;
  category: string;
  personName: string;
  reason: string;
}

@Component({
  selector: 'app-appointment-list',
  templateUrl: './list_appointment.component.html',
  styleUrls: ['./list_appointment.component.css'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
})
export class AppointmentListComponent implements OnInit {
  activeAppointments: Appointment[] = [];
  expiredAppointments: Appointment[] = [];
  isLoading: boolean = false;
  error: string | null = null;

  constructor(
    private appointmentService: AppointmentService,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.loadAppointments();
  }

  loadAppointments(): void {
    this.isLoading = true;
    this.error = null;

    this.appointmentService.getAppointments().subscribe({
      next: (data: Appointment[]) => {
        const now = new Date();
        this.activeAppointments = data.filter(
          (appointment) => new Date(appointment.dateTime) >= now
        );
        this.expiredAppointments = data.filter(
          (appointment) => new Date(appointment.dateTime) < now
        );
        this.isLoading = false;
      },
      error: (error) => {
        console.error('Error loading appointments:', error);
        this.error = 'Failed to load appointments. Please try again.';
        this.isLoading = false;
      },
    });
  }

  editAppointment(id: number): void {
    if (id) {
      this.router.navigate([`/edit-appointment/${id}`]);
    }
  }

  deleteAppointment(id: number): void {
    if (!id) {
      return;
    }

    const confirmMessage = 'Are you sure you want to delete this appointment?';
    if (confirm(confirmMessage)) {
      this.appointmentService.deleteAppointment(id).subscribe({
        next: () => {
          this.loadAppointments();
          // Optional: Show success message
        },
        error: (error) => {
          console.error('Error deleting appointment:', error);
          alert('Failed to delete appointment. Please try again.');
        },
      });
    }
  }

  // Method to handle tab navigation (if needed for the nav-tabs in HTML)
  navigateToTab(tab: string): void {
    switch (tab) {
      case 'schedule':
        this.router.navigate(['/appointments/schedule']);
        break;
      case 'manage':
        this.router.navigate(['/appointments/manage']);
        break;
      case 'status':
        this.router.navigate(['/appointments/status']);
        break;
      case 'settings':
        this.router.navigate(['/appointments/settings']);
        break;
      default:
        this.router.navigate(['/appointments']);
    }
  }

  // Helper method to get total appointments count
  getTotalAppointments(): number {
    return (
      (this.activeAppointments?.length || 0) +
      (this.expiredAppointments?.length || 0)
    );
  }

  // Helper method to refresh appointments
  refreshAppointments(): void {
    this.loadAppointments();
  }

  // Helper method to check if appointment is expired
  isAppointmentExpired(dateTime: string | Date): boolean {
    return new Date(dateTime) < new Date();
  }

  // Method to handle category styling (if needed)
  getCategoryClass(category: string): string {
    return `category-${category.toLowerCase()}`;
  }
}
