export interface Department {
  department_id: number;
  department_name: string;
  bldg_no: number;
  location: number;
}

export interface Project {
  project_id: number;
  project_name: string;
  start_date: string; // ISO date string e.g. "2026-01-01"
  due_date: string;
  department: number; // FK → department_id
}

export interface Employee {
  employee_id: number;
  name: string;
  contact_information: string;
  address: string;
  department: number; // FK → department_id
  projects: number[]; // M2M → project_ids
}