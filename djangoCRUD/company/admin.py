from django.contrib import admin
from .models import Department, Employee, Project

admin.site.register(Employee)
admin.site.register(Department)
admin.site.register(Project)