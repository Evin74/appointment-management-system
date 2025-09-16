from django.urls import path
from . import views

urlpatterns = [
    path('admins/', views.admin_list, name='admin_list'),
    path('admins/<int:pk>/', views.admin_detail, name='admin_detail'),
    path('users/', views.user_list, name='user_list'),
    path('users/<int:pk>/', views.user_detail, name='user_detail'),
# Schedule URLs
    path('schedules/', views.schedule_list, name='schedule_list'),
    path('schedules/<int:pk>/', views.schedule_detail, name='schedule_detail'),
    
    # UserAppointment URLs
    path('user-appointments/', views.user_appointment_list, name='user_appointment_list'),
    path('user-appointments/<int:pk>/', views.user_appointment_detail, name='user_appointment_detail'),
    
    # Appointment URLs
    path('appointments/', views.appointment_list, name='appointment_list'),
    path('appointments/<int:pk>/', views.appointment_detail, name='appointment_detail'),
    
    # TimeSlot URLs
    path('time-slots/', views.time_slot_list, name='time_slot_list'),
    path('time-slots/<int:pk>/', views.time_slot_detail, name='time_slot_detail'),
    
    # AppConfig URLs
    path('app-configs/', views.app_config_list, name='app_config_list'),
    path('app-configs/<int:pk>/', views.app_config_detail, name='app_config_detail'),
    
    # UserSettings URLs
    path('user-settings/', views.user_settings_list, name='user_settings_list'),
    path('user-settings/<int:pk>/', views.user_settings_detail, name='user_settings_detail'),

      # Admin Authentication URLs
    path('admin/login/', views.admin_login, name='admin_login'),
    path('admin/register/', views.admin_register, name='admin_register'),
    path('admin/logout/', views.admin_logout, name='admin_logout'),
]