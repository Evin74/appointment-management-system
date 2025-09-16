from django.shortcuts import render

# Create your views here.
from rest_framework.decorators import api_view
from rest_framework.response import Response
from rest_framework import status
from .models import Admin, User, Schedule, UserAppointment, Appointment, TimeSlot, AppConfig, UserSettings
from .serializers import (AdminSerializer, UserSerializer, ScheduleSerializer, 
                         UserAppointmentSerializer, AppointmentSerializer, 
                         TimeSlotSerializer, AppConfigSerializer, UserSettingsSerializer)
from django.contrib.auth.models import User as DjangoUser
from django.utils import timezone
from django.contrib.auth.hashers import check_password

# Admin Views
@api_view(['GET', 'POST'])
def admin_list(request):
    if request.method == 'GET':
        admins = Admin.objects.all()
        serializer = AdminSerializer(admins, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = AdminSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def admin_detail(request, pk):
    try:
        admin = Admin.objects.get(pk=pk)
    except Admin.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = AdminSerializer(admin)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = AdminSerializer(admin, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        admin.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# User Views
@api_view(['GET', 'POST'])
def user_list(request):
    if request.method == 'GET':
        users = User.objects.all()
        serializer = UserSerializer(users, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = UserSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def user_detail(request, pk):
    try:
        user = User.objects.get(pk=pk)
    except User.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = UserSerializer(user)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = UserSerializer(user, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        user.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# Schedule Views
@api_view(['GET', 'POST'])
def schedule_list(request):
    if request.method == 'GET':
        schedules = Schedule.objects.all()
        serializer = ScheduleSerializer(schedules, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = ScheduleSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def schedule_detail(request, pk):
    try:
        schedule = Schedule.objects.get(pk=pk)
    except Schedule.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = ScheduleSerializer(schedule)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = ScheduleSerializer(schedule, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        schedule.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# UserAppointment Views
@api_view(['GET', 'POST'])
def user_appointment_list(request):
    if request.method == 'GET':
        appointments = UserAppointment.objects.all()
        serializer = UserAppointmentSerializer(appointments, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = UserAppointmentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def user_appointment_detail(request, pk):
    try:
        appointment = UserAppointment.objects.get(pk=pk)
    except UserAppointment.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = UserAppointmentSerializer(appointment)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = UserAppointmentSerializer(appointment, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        appointment.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# Appointment Views
@api_view(['GET', 'POST'])
def appointment_list(request):
    if request.method == 'GET':
        appointments = Appointment.objects.all()
        serializer = AppointmentSerializer(appointments, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = AppointmentSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def appointment_detail(request, pk):
    try:
        appointment = Appointment.objects.get(pk=pk)
    except Appointment.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = AppointmentSerializer(appointment)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = AppointmentSerializer(appointment, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        appointment.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# TimeSlot Views
@api_view(['GET', 'POST'])
def time_slot_list(request):
    if request.method == 'GET':
        time_slots = TimeSlot.objects.all()
        serializer = TimeSlotSerializer(time_slots, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = TimeSlotSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def time_slot_detail(request, pk):
    try:
        time_slot = TimeSlot.objects.get(pk=pk)
    except TimeSlot.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = TimeSlotSerializer(time_slot)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = TimeSlotSerializer(time_slot, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        time_slot.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# AppConfig Views
@api_view(['GET', 'POST'])
def app_config_list(request):
    if request.method == 'GET':
        configs = AppConfig.objects.all()
        serializer = AppConfigSerializer(configs, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = AppConfigSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def app_config_detail(request, pk):
    try:
        config = AppConfig.objects.get(pk=pk)
    except AppConfig.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = AppConfigSerializer(config)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = AppConfigSerializer(config, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        config.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)

# UserSettings Views
@api_view(['GET', 'POST'])
def user_settings_list(request):
    if request.method == 'GET':
        user_settings = UserSettings.objects.all()
        serializer = UserSettingsSerializer(user_settings, many=True)
        return Response(serializer.data)
    
    elif request.method == 'POST':
        serializer = UserSettingsSerializer(data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data, status=status.HTTP_201_CREATED)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)

@api_view(['GET', 'PUT', 'DELETE'])
def user_settings_detail(request, pk):
    try:
        user_setting = UserSettings.objects.get(pk=pk)
    except UserSettings.DoesNotExist:
        return Response(status=status.HTTP_404_NOT_FOUND)
    
    if request.method == 'GET':
        serializer = UserSettingsSerializer(user_setting)
        return Response(serializer.data)
    
    elif request.method == 'PUT':
        serializer = UserSettingsSerializer(user_setting, data=request.data)
        if serializer.is_valid():
            serializer.save()
            return Response(serializer.data)
        return Response(serializer.errors, status=status.HTTP_400_BAD_REQUEST)
    
    elif request.method == 'DELETE':
        user_setting.delete()
        return Response(status=status.HTTP_204_NO_CONTENT)



@api_view(['POST'])
def login(request):
    email = request.data.get('username')  # Your Angular sends 'username'
    password = request.data.get('password')
    
    try:
        # Check if it's a User login
        user_obj = User.objects.get(email=email)
        if check_password(password, user_obj.password):
            return Response({
                'success': True,
                'user_type': 'user',
                'user_id': user_obj.id,
                'name': user_obj.name
            })
    except User.DoesNotExist:
        pass
    
    try:
        # Check if it's an Admin login
        admin_obj = Admin.objects.get(email=email)
        if admin_obj.check_password(password):
            return Response({
                'success': True,
                'user_type': 'admin',
                'user_id': admin_obj.id,
                'name': admin_obj.name
            })
    except Admin.DoesNotExist:
        pass
    
    return Response({
        'success': False,
        'message': 'Invalid credentials'
    }, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['POST'])
def admin_register(request):
    """Register a new admin"""
    try:
        # Check if admin already exists
        if Admin.objects.filter(email=request.data.get('email')).exists():
            return Response({
                'success': False,
                'message': 'Admin with this email already exists'
            }, status=status.HTTP_400_BAD_REQUEST)
        
        # Create Django User first (required for Admin model)
        email = request.data.get('email')
        name = request.data.get('name', '')
        
        django_user = DjangoUser.objects.create_user(
            username=email,  # Use email as username
            email=email,
            first_name=name.split()[0] if name else '',
            last_name=' '.join(name.split()[1:]) if len(name.split()) > 1 else ''
        )
        
        # Create Admin
        admin_data = request.data.copy()
        admin_data['user'] = django_user.id
        
        serializer = AdminSerializer(data=admin_data)
        if serializer.is_valid():
            admin = serializer.save()
            return Response({
                'success': True,
                'message': 'Admin registered successfully',
                'admin_id': admin.id,
                'name': admin.name,
                'email': admin.email,
                'job_id': admin.job_id
            }, status=status.HTTP_201_CREATED)
        else:
            # If admin creation fails, delete the Django user
            django_user.delete()
            return Response({
                'success': False,
                'message': 'Invalid data',
                'errors': serializer.errors
            }, status=status.HTTP_400_BAD_REQUEST)
            
    except Exception as e:
        return Response({
            'success': False,
            'message': str(e)
        }, status=status.HTTP_500_INTERNAL_SERVER_ERROR)

@api_view(['POST'])
def admin_login(request):
    """Login for admin only"""
    email = request.data.get('username') or request.data.get('email')
    password = request.data.get('password')
    
    if not email or not password:
        return Response({
            'success': False,
            'message': 'Email and password are required'
        }, status=status.HTTP_400_BAD_REQUEST)
    
    try:
        # Check admin login
        admin_obj = Admin.objects.get(email=email)
        if admin_obj.check_password(password):
            # Update admin as active
            admin_obj.is_active = True
            admin_obj.save()
            
            return Response({
                'success': True,
                'message': 'Login successful',
                'admin_id': admin_obj.id,
                'name': admin_obj.name,
                'email': admin_obj.email,
                'job_id': admin_obj.job_id
            })
        else:
            return Response({
                'success': False,
                'message': 'Invalid email or password'
            }, status=status.HTTP_401_UNAUTHORIZED)
            
    except Admin.DoesNotExist:
        return Response({
            'success': False,
            'message': 'Admin not found'
        }, status=status.HTTP_401_UNAUTHORIZED)

@api_view(['POST'])
def admin_logout(request):
    """Logout admin"""
    admin_id = request.data.get('admin_id')
    
    if admin_id:
        try:
            admin_obj = Admin.objects.get(id=admin_id)
            admin_obj.is_active = False
            admin_obj.save()
            return Response({
                'success': True,
                'message': 'Logged out successfully'
            })
        except Admin.DoesNotExist:
            pass
    
    return Response({
        'success': True,
        'message': 'Logged out'
    })