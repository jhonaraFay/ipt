from django.db import models

class Department(models.Model):
    department_id = models.AutoField(primary_key=True)
    department_name = models.CharField(max_length=255)
    bldg_no = models.IntegerField(default=0)
    location = models.IntegerField(default=0)

    class Meta:
        db_table = 'department'

class Project(models.Model):
    project_id = models.AutoField(primary_key=True)
    project_name = models.CharField(max_length=255)
    start_date = models.DateField()
    due_date = models.DateField()
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name='projects')

    class Meta:
        db_table = 'project'

class Employee(models.Model):
    employee_id = models.AutoField(primary_key=True)
    name = models.CharField(max_length=255)
    contact_information = models.CharField(max_length=255)
    address = models.CharField(max_length=255)
    department = models.ForeignKey(Department, on_delete=models.CASCADE, related_name='employees')
    projects = models.ManyToManyField(Project, related_name='employees', blank=True)

    class Meta:
        db_table = 'employee'