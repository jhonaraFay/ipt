import React, { useEffect, useState } from "react";
import { getEmployees, createEmployee, updateEmployee, deleteEmployee, getDepartments, getProjects } from "../api";
import { Department, Employee, Project } from "../types";

const EmployeeList: React.FC = () => {
  const [items, setItems] = useState<Employee[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Employee | null>(null);
  const [error, setError] = useState("");
  const blank = { name: "", contact_information: "", address: "", department: 0, projects: [] as number[] };
  const [form, setForm] = useState(blank);

  const load = () => {
    getEmployees().then(setItems).catch(() => setError("Failed to load employees"));
    getDepartments().then(setDepartments);
    getProjects().then(setProjects);
  };
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(blank); setShowForm(true); };
  const openEdit = (e: Employee) => {
    setEditing(e);
    setForm({ name: e.name, contact_information: e.contact_information, address: e.address, department: e.department, projects: e.projects });
    setShowForm(true);
  };
  const cancel = () => { setShowForm(false); setEditing(null); };

  const save = async () => {
    try {
      if (editing) await updateEmployee(editing.employee_id, form);
      else await createEmployee(form);
      cancel(); load();
    } catch { setError("Save failed"); }
  };

  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  const remove = async (id: number) => {
    if (confirmDelete !== id) { setConfirmDelete(id); return; }
    try { await deleteEmployee(id); setConfirmDelete(null); load(); } catch { setError("Delete failed"); }
  };

  const deptName = (id: number) => departments.find(d => d.department_id === id)?.department_name ?? id;
  const projNames = (ids: number[]) => ids.map(id => projects.find(p => p.project_id === id)?.project_name ?? id).join(", ");

  const handleProjectSelect = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = Array.from(e.target.selectedOptions).map(o => +o.value);
    setForm(f => ({ ...f, projects: selected }));
  };

  const inputCls = "bg-[#1e2330] border border-[#2a3040] text-[#e8eaf0] px-3 py-2 rounded-md text-xs font-mono outline-none focus:border-[#e8ff5a] transition-colors w-full";

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <h2 className="font-sans font-bold text-xl text-[#e8eaf0]">Employees</h2>
        <span className="text-xs bg-[#1e2330] border border-[#2a3040] text-[#7a8099] px-2 py-0.5 rounded-full">
          {items.length} records
        </span>
        <button onClick={openCreate} className="ml-auto bg-[#e8ff5a] text-[#0d0f14] font-bold text-sm px-4 py-1.5 rounded-md hover:brightness-110 transition-all cursor-pointer">
          + New
        </button>
      </div>

      {error && <p className="text-[#ff5a7a] text-xs mb-3">{error}</p>}

      {showForm && (
        <div className="bg-[#161a22] border border-[#2a3040] rounded-xl p-5 mb-5">
          <h3 className="font-sans font-bold text-sm text-[#e8ff5a] mb-4">
            {editing ? "Edit Employee" : "New Employee"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[#7a8099] text-xs">Name</label>
              <input className={inputCls} value={form.name} onChange={e => setForm({ ...form, name: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[#7a8099] text-xs">Contact Info</label>
              <input className={inputCls} value={form.contact_information} onChange={e => setForm({ ...form, contact_information: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[#7a8099] text-xs">Address</label>
              <input className={inputCls} value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[#7a8099] text-xs">Department</label>
              <select className={inputCls} value={form.department} onChange={e => setForm({ ...form, department: +e.target.value })}>
                <option value={0}>-- Select --</option>
                {departments.map(d => <option key={d.department_id} value={d.department_id}>{d.department_name}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1 sm:col-span-2">
              <label className="text-[#7a8099] text-xs">Projects (hold Ctrl/Cmd to select multiple)</label>
              <select
                multiple
                className={`${inputCls} min-h-[90px]`}
                value={form.projects.map(String)}
                onChange={handleProjectSelect}
              >
                {projects.map(p => <option key={p.project_id} value={p.project_id}>{p.project_name}</option>)}
              </select>
            </div>
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={save} className="bg-[#e8ff5a] text-[#0d0f14] font-bold text-xs px-4 py-2 rounded-md hover:brightness-110 transition-all cursor-pointer">Save</button>
            <button onClick={cancel} className="bg-[#1e2330] text-[#7a8099] border border-[#2a3040] text-xs px-4 py-2 rounded-md hover:border-[#7a8099] transition-all cursor-pointer">Cancel</button>
          </div>
        </div>
      )}

      <div className="overflow-x-auto border border-[#2a3040] rounded-xl mb-6">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="bg-[#1e2330]">
              {["ID", "Name", "Contact", "Address", "Department", "Projects", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-[#7a8099] font-medium border-b border-[#2a3040] whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr><td colSpan={7} className="text-center text-[#7a8099] py-6">No employees found.</td></tr>
            )}
            {items.map(emp => (
              <tr key={emp.employee_id} className="border-b border-[#2a3040] last:border-0 hover:bg-[#1e2330] transition-colors">
                <td className="px-4 py-3"><span className="bg-[#1e2330] border border-[#2a3040] text-[#5af0e8] px-2 py-0.5 rounded-full">{emp.employee_id}</span></td>
                <td className="px-4 py-3">{emp.name}</td>
                <td className="px-4 py-3">{emp.contact_information}</td>
                <td className="px-4 py-3">{emp.address}</td>
                <td className="px-4 py-3">{deptName(emp.department)}</td>
                <td className="px-4 py-3">{emp.projects.length ? projNames(emp.projects) : <span className="text-[#7a8099]">—</span>}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(emp)} className="bg-[#1e2330] text-[#5af0e8] border border-[#2a3040] text-xs px-3 py-1.5 rounded-md hover:border-[#5af0e8] transition-all cursor-pointer">Edit</button>
                    <button onClick={() => remove(emp.employee_id)} className={`border text-xs px-3 py-1.5 rounded-md transition-all cursor-pointer ${confirmDelete === emp.employee_id ? "bg-[#ff5a7a] text-white border-[#ff5a7a]" : "text-[#ff5a7a] border-transparent hover:border-[#ff5a7a] hover:bg-[#ff5a7a18]"}`}>
                      {confirmDelete === emp.employee_id ? "Sure?" : "Delete"}
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default EmployeeList;