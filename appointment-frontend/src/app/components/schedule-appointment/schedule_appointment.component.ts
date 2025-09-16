import { Component, OnInit } from '@angular/core';
import { FormBuilder, FormGroup, Validators } from '@angular/forms';
import { AppointmentService } from '../../services/appointment.service';
import { CommonModule } from '@angular/common';
import { ReactiveFormsModule } from '@angular/forms';
@Component({
  selector: 'app-schedule-appointment',
  templateUrl: './schedule_appointment.component.html',
  styleUrls: ['./schedule_appointment.component.css'],
  standalone: true, // Add this
  imports: [ReactiveFormsModule, CommonModule], // Add these imports
})
export class ScheduleAppointmentComponent implements OnInit {
  appointmentForm!: FormGroup;
  submitted = false;
  constructor(
    private formBuilder: FormBuilder,
    private appointmentService: AppointmentService
  ) {}
  ngOnInit(): void {
    this.appointmentForm = this.formBuilder.group({
      dateTime: ['', Validators.required],
      category: ['', Validators.required],
      personName: ['', Validators.required],
      reason: ['', Validators.required],
    });
  } // Convenience getter for easy access to form fields
  get f() {
    return this.appointmentForm.controls;
  }
  onSubmit(): void {
    this.submitted = true;
    // Stop here if form is invalid
    if (this.appointmentForm.invalid) {
      return;
    }
    // Submit form data
    this.appointmentService
      .scheduleAppointment(this.appointmentForm.value)
      .subscribe(
        (data) => {
          console.log('Appointment scheduled successfully', data);
        },
        (error) => {
          console.error('Scheduling appointment failed', error);
        }
      );
  }
  onCancel(): void {
    this.submitted = false;
    this.appointmentForm.reset();
  }
}
