import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { AppointmentService } from '../../services/appointment.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';

@Component({
  selector: 'app-edit-appointment',
  templateUrl: './manage_appointment.component.html',
  styleUrls: ['./manage_appointment.component.css'],
  standalone: true,
  imports: [ReactiveFormsModule, CommonModule],
})
export class EditAppointmentComponent implements OnInit {
  appointmentForm!: FormGroup;
  submitted = false;
  appointmentId!: number;

  constructor(
    private formBuilder: FormBuilder,
    private appointmentService: AppointmentService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.appointmentId = +this.route.snapshot.paramMap.get('id')!;

    this.appointmentForm = this.formBuilder.group({
      dateTime: ['', Validators.required],
      time: ['', Validators.required], // Added separate time field
      category: ['', Validators.required],
      personName: ['', Validators.required],
      reason: ['', Validators.required],
    });

    this.appointmentService
      .getAppointment(this.appointmentId)
      .subscribe((data: any) => {
        // If your backend returns datetime, you might need to split it
        if (data.dateTime) {
          const datetime = new Date(data.dateTime);
          const date = datetime.toISOString().split('T')[0];
          const time = datetime.toTimeString().split(' ')[0].substring(0, 5);

          this.appointmentForm.patchValue({
            ...data,
            dateTime: date,
            time: time,
          });
        } else {
          this.appointmentForm.patchValue(data);
        }
      });
  }

  get f() {
    return this.appointmentForm.controls;
  }

  onSubmit(): void {
    this.submitted = true;

    if (this.appointmentForm.invalid) {
      return;
    }

    // Combine date and time before sending to backend
    const formData = { ...this.appointmentForm.value };
    if (formData.dateTime && formData.time) {
      formData.dateTime = `${formData.dateTime}T${formData.time}`;
    }

    this.appointmentService
      .updateAppointment(this.appointmentId, formData)
      .subscribe(
        (data: any) => {
          console.log('Appointment updated successfully', data);
          this.router.navigate(['/appointments']);
        },
        (error: any) => {
          console.error('Updating appointment failed', error);
        }
      );
  }

  onCancel(): void {
    this.router.navigate(['/appointments']);
  }

  onDelete(): void {
    if (confirm('Are you sure you want to delete this appointment?')) {
      this.appointmentService.deleteAppointment(this.appointmentId).subscribe(
        (data: any) => {
          console.log('Appointment deleted successfully', data);
          this.router.navigate(['/appointments']);
        },
        (error: any) => {
          console.error('Deleting appointment failed', error);
        }
      );
    }
  }
  navigateToPage(page: string): void {
    switch (page) {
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
}
