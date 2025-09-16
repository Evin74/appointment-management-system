import { Component, OnInit } from '@angular/core';
import { Router } from '@angular/router';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface AppSettings {
  defaultDuration: number;
  timezone: string;
  businessStart: string;
  businessEnd: string;
  workingDays: string[];
  notifications: {
    appointmentCreated: boolean;
    appointmentUpdated: boolean;
    appointmentCancelled: boolean;
    reminderEmails: boolean;
  };
  reminderTime: number;
  adminEmail: string;
  autoBackup: boolean;
  backupFrequency: string;
}

export interface Category {
  id?: number;
  name: string;
}

export interface Person {
  id?: number;
  name: string;
  email: string;
}

@Component({
  selector: './settings.component',
  templateUrl: './settings.component.html',
  styleUrls: ['./settings.component.css'],
  standalone: true,
  imports: [CommonModule, FormsModule],
})
export class SettingsAppointmentComponent implements OnInit {
  selectedCategory: string = 'general';
  selectedFile: File | null = null;

  settings: AppSettings = {
    defaultDuration: 60,
    timezone: 'UTC',
    businessStart: '09:00',
    businessEnd: '17:00',
    workingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
    notifications: {
      appointmentCreated: true,
      appointmentUpdated: true,
      appointmentCancelled: true,
      reminderEmails: true,
    },
    reminderTime: 60,
    adminEmail: 'admin@example.com',
    autoBackup: false,
    backupFrequency: 'weekly',
  };

  categories: Category[] = [
    { id: 1, name: 'Doctor' },
    { id: 2, name: 'Engineer' },
    { id: 3, name: 'Consultation' },
    { id: 4, name: 'Meeting' },
  ];

  people: Person[] = [
    { id: 1, name: 'Dr. Smith', email: 'dr.smith@hospital.com' },
    { id: 2, name: 'John Engineer', email: 'john@engineering.com' },
    { id: 3, name: 'Jane Consultant', email: 'jane@consulting.com' },
    { id: 4, name: 'Team Lead', email: 'lead@company.com' },
  ];

  newCategory: string = '';
  newPerson: Person = { name: '', email: '' };

  weekDays = [
    { value: 'sunday', label: 'Sunday' },
    { value: 'monday', label: 'Monday' },
    { value: 'tuesday', label: 'Tuesday' },
    { value: 'wednesday', label: 'Wednesday' },
    { value: 'thursday', label: 'Thursday' },
    { value: 'friday', label: 'Friday' },
    { value: 'saturday', label: 'Saturday' },
  ];

  constructor(private router: Router) {}

  ngOnInit(): void {
    this.loadSettings();
  }

  loadSettings(): void {
    // Load settings from localStorage or service
    const savedSettings = localStorage.getItem('appointmentSettings');
    if (savedSettings) {
      this.settings = { ...this.settings, ...JSON.parse(savedSettings) };
    }

    const savedCategories = localStorage.getItem('appointmentCategories');
    if (savedCategories) {
      this.categories = JSON.parse(savedCategories);
    }

    const savedPeople = localStorage.getItem('appointmentPeople');
    if (savedPeople) {
      this.people = JSON.parse(savedPeople);
    }
  }

  selectCategory(category: string): void {
    this.selectedCategory = category;
  }

  toggleWorkingDay(day: string): void {
    const index = this.settings.workingDays.indexOf(day);
    if (index > -1) {
      this.settings.workingDays.splice(index, 1);
    } else {
      this.settings.workingDays.push(day);
    }
  }

  addCategory(): void {
    if (this.newCategory.trim()) {
      const newCat: Category = {
        id: this.categories.length + 1,
        name: this.newCategory.trim(),
      };
      this.categories.push(newCat);
      this.newCategory = '';
    }
  }

  removeCategory(index: number): void {
    if (confirm('Are you sure you want to remove this category?')) {
      this.categories.splice(index, 1);
    }
  }

  addPerson(): void {
    if (this.newPerson.name.trim() && this.newPerson.email.trim()) {
      const newPersonObj: Person = {
        id: this.people.length + 1,
        name: this.newPerson.name.trim(),
        email: this.newPerson.email.trim(),
      };
      this.people.push(newPersonObj);
      this.newPerson = { name: '', email: '' };
    } else {
      alert('Please fill in both name and email.');
    }
  }

  removePerson(index: number): void {
    if (confirm('Are you sure you want to remove this person?')) {
      this.people.splice(index, 1);
    }
  }

  exportData(format: string): void {
    // Mock export functionality
    const data = {
      settings: this.settings,
      categories: this.categories,
      people: this.people,
      exportDate: new Date().toISOString(),
    };

    let content: string;
    let filename: string;
    let mimeType: string;

    switch (format) {
      case 'csv':
        content = this.convertToCSV(data);
        filename = 'appointments_export.csv';
        mimeType = 'text/csv';
        break;
      case 'json':
        content = JSON.stringify(data, null, 2);
        filename = 'appointments_export.json';
        mimeType = 'application/json';
        break;
      case 'pdf':
        // For PDF, we'd typically use a library like jsPDF
        alert(
          'PDF export functionality would be implemented with a PDF library.'
        );
        return;
      default:
        return;
    }

    this.downloadFile(content, filename, mimeType);
  }

  private convertToCSV(data: any): string {
    // Simple CSV conversion for demo
    let csv = 'Type,Name,Value\n';

    // Add settings
    Object.entries(data.settings).forEach(([key, value]) => {
      csv += `Setting,${key},"${JSON.stringify(value)}"\n`;
    });

    // Add categories
    data.categories.forEach((cat: Category) => {
      csv += `Category,${cat.name},""\n`;
    });

    // Add people
    data.people.forEach((person: Person) => {
      csv += `Person,${person.name},${person.email}\n`;
    });

    return csv;
  }

  private downloadFile(
    content: string,
    filename: string,
    mimeType: string
  ): void {
    const blob = new Blob([content], { type: mimeType });
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    link.click();
    window.URL.revokeObjectURL(url);
  }

  onFileSelected(event: any): void {
    const file = event.target.files[0];
    if (file) {
      this.selectedFile = file;
    }
  }

  importData(): void {
    if (!this.selectedFile) {
      alert('Please select a file to import.');
      return;
    }

    const reader = new FileReader();
    reader.onload = (e) => {
      try {
        const content = e.target?.result as string;
        const data = JSON.parse(content);

        // Validate and import data
        if (data.settings) {
          this.settings = { ...this.settings, ...data.settings };
        }
        if (data.categories) {
          this.categories = data.categories;
        }
        if (data.people) {
          this.people = data.people;
        }

        alert('Data imported successfully!');
        this.selectedFile = null;
      } catch (error) {
        alert('Error importing file. Please check the file format.');
        console.error('Import error:', error);
      }
    };

    reader.readAsText(this.selectedFile);
  }

  onSave(): void {
    // Save settings to localStorage or service
    localStorage.setItem('appointmentSettings', JSON.stringify(this.settings));
    localStorage.setItem(
      'appointmentCategories',
      JSON.stringify(this.categories)
    );
    localStorage.setItem('appointmentPeople', JSON.stringify(this.people));

    // In a real app, you would call a service
    // this.settingsService.saveSettings(this.settings).subscribe(...)

    alert('Settings saved successfully!');
  }

  onCancel(): void {
    // Navigate back or reload original settings
    if (
      confirm(
        'Are you sure you want to cancel? Any unsaved changes will be lost.'
      )
    ) {
      this.loadSettings(); // Reload original settings
      this.router.navigate(['/appointments']);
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
  // Validation methods
  private validateEmail(email: string): boolean {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  }

  private validateSettings(): boolean {
    // Basic validation
    if (
      !this.settings.adminEmail ||
      !this.validateEmail(this.settings.adminEmail)
    ) {
      alert('Please enter a valid admin email address.');
      return false;
    }

    if (this.settings.businessStart >= this.settings.businessEnd) {
      alert('Business start time must be before end time.');
      return false;
    }

    if (this.settings.workingDays.length === 0) {
      alert('Please select at least one working day.');
      return false;
    }

    return true;
  }

  // Helper method to check if a working day is selected
  isWorkingDaySelected(day: string): boolean {
    return this.settings.workingDays.includes(day);
  }

  // Reset settings to default
  resetToDefaults(): void {
    if (
      confirm('Are you sure you want to reset all settings to default values?')
    ) {
      this.settings = {
        defaultDuration: 60,
        timezone: 'UTC',
        businessStart: '09:00',
        businessEnd: '17:00',
        workingDays: ['monday', 'tuesday', 'wednesday', 'thursday', 'friday'],
        notifications: {
          appointmentCreated: true,
          appointmentUpdated: true,
          appointmentCancelled: true,
          reminderEmails: true,
        },
        reminderTime: 60,
        adminEmail: 'admin@example.com',
        autoBackup: false,
        backupFrequency: 'weekly',
      };
    }
  }
}
