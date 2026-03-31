from django.db import models
from django.contrib.auth.models import AbstractUser

class Department(models.Model):
    name = models.CharField(max_length=255)

    def __str__(self):
        return self.name

class Project(models.Model):
    name = models.CharField(max_length=255)
    description = models.TextField(blank=True)

    def __str__(self):
        return self.name

class Member(models.Model):
    name = models.CharField(max_length=255)
    image = models.ImageField(upload_to='members/', blank=True, null=True)
    description = models.TextField(blank=True)
    projects = models.ManyToManyField(Project, related_name='members', blank=True)
    department = models.ForeignKey(Department, on_delete=models.SET_NULL, null=True, blank=True, related_name='members')
    debt = models.DecimalField(max_digits=10, decimal_places=2, default=0.00)

    def __str__(self):
        return self.name

class User(AbstractUser):
    favorite_members = models.ManyToManyField(Member, related_name='favorited_by', blank=True)
    department = models.ForeignKey(Department, on_delete=models.SET_NULL, null=True, blank=True, related_name='users')
