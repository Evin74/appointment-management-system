from rest_framework import serializers
from .models import Admin, User, Schedule, UserAppointment, Appointment, TimeSlot, AppConfig, UserSettings
from django.contrib.auth.hashers import make_password

class AdminSerializer(serializers.ModelSerializer):
    class Meta:
        model = Admin
        fields = ['id', 'name', 'email', 'job_id', 'password', 'created_at', 'updated_at']
        extra_kwargs = {'password': {'write_only': True}}
    
    def create(self, validated_data):
        admin = Admin(**validated_data)
        admin.set_password(validated_data['password'])
        admin.save()
        return admin

class UserSerializer(serializers.ModelSerializer):
    class Meta:
        model = User
        fields = ['id', 'name', 'email', 'password', 'created_at', 'updated_at']
        extra_kwargs = {'password': {'write_only': True}}
    
    def validate_password(self, value):
        return make_password(value)

class ScheduleSerializer(serializers.ModelSerializer):
    class Meta:
        model = Schedule
        fields = ['id', 'admin', 'available_from', 'available_to', 'created_at', 'updated_at']

class UserAppointmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserAppointment
        fields = ['id', 'user', 'admin', 'from_time']

class AppointmentSerializer(serializers.ModelSerializer):
    class Meta:
        model = Appointment
        fields = ['id', 'user_appointment', 'has_expired', 'is_active', 'tag', 'place', 'status', 'contact', 'created_at', 'updated_at']

class TimeSlotSerializer(serializers.ModelSerializer):
    class Meta:
        model = TimeSlot
        fields = ['id', 'slot_date', 'from_time', 'to_time', 'admin']

class AppConfigSerializer(serializers.ModelSerializer):
    class Meta:
        model = AppConfig
        fields = ['id', 'key', 'value']

class UserSettingsSerializer(serializers.ModelSerializer):
    class Meta:
        model = UserSettings
        fields = ['id', 'name', 'last_login', 'is_active', 'user', 'is_loggon', 'created_at', 'updated_at']