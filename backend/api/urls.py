from django.urls import path
from . import views

urlpatterns = [
    path('members/', views.list_members, name='member-list'),
    path('projects/', views.list_projects, name='project-list'),
    path('members/create/', views.create_member, name='member-create'),
    path('members/<int:pk>/', views.get_member, name='member-detail'),
    path('members/<int:pk>/projects/', views.get_member_projects, name='member-projects'),
    path('members/<int:pk>/debt/', views.get_member_debt, name='member-debt'),
    path('members/<int:pk>/update/', views.update_member, name='member-update'),
    path('departments/', views.list_departments, name='department-list'),
    path('users/profile/', views.user_profile, name='user-profile'),
    path('login/', views.login_view, name='login'),
]
