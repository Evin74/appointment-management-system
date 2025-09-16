from django.db import models
from django.contrib.auth.hashers import make_password, check_password
from django.contrib.auth.models import User

class Admin(models.Model):
    user = models.OneToOneField(User, on_delete=models.CASCADE)
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    job_id = models.IntegerField()
    password = models.CharField(max_length=128)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    is_active = models.BooleanField(default=True)
    
    def set_password(self, raw_password):
        self.password = make_password(raw_password)
    
    def check_password(self, raw_password):
        return check_password(raw_password, self.password)
    
    def __str__(self):
        return self.name

class User(models.Model):
    name = models.CharField(max_length=100)
    email = models.EmailField(unique=True)
    password = models.CharField(max_length=128)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    def __str__(self):
        return f"{self.name} ({self.email})"

class Schedule(models.Model):
    admin = models.ForeignKey('Admin', on_delete=models.CASCADE)
    available_from = models.DateTimeField()
    available_to = models.DateTimeField()
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"Schedule for {self.admin.name}"

class UserAppointment(models.Model):
    user = models.ForeignKey('User', related_name='user_appointments', on_delete=models.CASCADE)
    admin = models.ForeignKey('Admin', related_name='admin_appointments', on_delete=models.CASCADE)
    from_time = models.DateTimeField()
    
    def __str__(self):
        return f"Appointment for {self.user.name} with {self.admin.name}"

class Appointment(models.Model):
    user_appointment = models.ForeignKey('UserAppointment', on_delete=models.CASCADE, related_name='appointments')
    has_expired = models.BooleanField(default=False)
    is_active = models.BooleanField(default=True)
    tag = models.CharField(max_length=50, blank=True)
    place = models.CharField(max_length=100)
    status = models.CharField(max_length=100)
    contact = models.CharField(max_length=100)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"{self.status} - {self.place}"

class TimeSlot(models.Model):
    slot_date = models.DateField()
    from_time = models.TimeField()
    to_time = models.TimeField()
    admin = models.ForeignKey('Admin', on_delete=models.CASCADE, related_name='time_slots')
    
    def __str__(self):
        return f"Time slot on {self.slot_date}"

class AppConfig(models.Model):
    key = models.CharField(max_length=255, unique=True)
    value = models.TextField()
    
    def __str__(self):
        return f"{self.key}: {self.value}"

class UserSettings(models.Model):
    name = models.CharField(max_length=255)
    last_login = models.DateTimeField(null=True, blank=True)
    is_active = models.BooleanField(default=True)
    user = models.ForeignKey('User', on_delete=models.CASCADE, related_name='user_settings')
    is_loggon = models.BooleanField(default=False)
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)
    
    def __str__(self):
        return f"Settings for {self.user.name}"