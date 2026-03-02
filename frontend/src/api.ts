import axios from "axios";
import { Department, Employee, Project } from "./types";

const api = axios.create({
  baseURL: "http://localhost:8000/api",
  headers: { "Content-Type": "application/json" },
});

// ─── Departments ─────────────────────────────────────────────
export const getDepartments = () =>
  api.get<Department[]>("/departments/").then((r) => r.data);

export const createDepartment = (data: Omit<Department, "department_id">) =>
  api.post<Department>("/departments/", data).then((r) => r.data);

export const updateDepartment = (id: number, data: Partial<Department>) =>
  api.put<Department>(`/departments/${id}/`, data).then((r) => r.data);

export const deleteDepartment = (id: number) =>
  api.delete(`/departments/${id}/`);

// ─── Projects ────────────────────────────────────────────────
export const getProjects = () =>
  api.get<Project[]>("/projects/").then((r) => r.data);

export const createProject = (data: Omit<Project, "project_id">) =>
  api.post<Project>("/projects/", data).then((r) => r.data);

export const updateProject = (id: number, data: Partial<Project>) =>
  api.put<Project>(`/projects/${id}/`, data).then((r) => r.data);

export const deleteProject = (id: number) =>
  api.delete(`/projects/${id}/`);

// ─── Employees ───────────────────────────────────────────────
export const getEmployees = () =>
  api.get<Employee[]>("/employees/").then((r) => r.data);

export const createEmployee = (data: Omit<Employee, "employee_id">) =>
  api.post<Employee>("/employees/", data).then((r) => r.data);

export const updateEmployee = (id: number, data: Partial<Employee>) =>
  api.put<Employee>(`/employees/${id}/`, data).then((r) => r.data);

export const deleteEmployee = (id: number) =>
  api.delete(`/employees/${id}/`);