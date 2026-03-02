import React, { useEffect, useState } from "react";
import { getProjects, createProject, updateProject, deleteProject, getDepartments } from "../api";
import { Department, Project } from "../types";

const ProjectList: React.FC = () => {
  const [items, setItems] = useState<Project[]>([]);
  const [departments, setDepartments] = useState<Department[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Project | null>(null);
  const [error, setError] = useState("");
  const blank = { project_name: "", start_date: "", due_date: "", department: 0 };
  const [form, setForm] = useState(blank);

  const load = () => {
    getProjects().then(setItems).catch(() => setError("Failed to load projects"));
    getDepartments().then(setDepartments);
  };
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(blank); setShowForm(true); };
  const openEdit = (p: Project) => {
    setEditing(p);
    setForm({ project_name: p.project_name, start_date: p.start_date, due_date: p.due_date, department: p.department });
    setShowForm(true);
  };
  const cancel = () => { setShowForm(false); setEditing(null); };

  const save = async () => {
    try {
      if (editing) await updateProject(editing.project_id, form);
      else await createProject(form);
      cancel(); load();
    } catch { setError("Save failed"); }
  };

  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  const remove = async (id: number) => {
    if (confirmDelete !== id) { setConfirmDelete(id); return; }
    try { await deleteProject(id); setConfirmDelete(null); load(); } catch { setError("Delete failed"); }
  };

  const deptName = (id: number) =>
    departments.find(d => d.department_id === id)?.department_name ?? id;

  const inputCls = "bg-[#1e2330] border border-[#2a3040] text-[#e8eaf0] px-3 py-2 rounded-md text-xs font-mono outline-none focus:border-[#e8ff5a] transition-colors w-full";

  return (
    <div>
      <div className="flex items-center gap-3 mb-5">
        <h2 className="font-sans font-bold text-xl text-[#e8eaf0]">Projects</h2>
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
            {editing ? "Edit Project" : "New Project"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="flex flex-col gap-1">
              <label className="text-[#7a8099] text-xs">Project Name</label>
              <input className={inputCls} value={form.project_name} onChange={e => setForm({ ...form, project_name: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[#7a8099] text-xs">Department</label>
              <select className={inputCls} value={form.department} onChange={e => setForm({ ...form, department: +e.target.value })}>
                <option value={0}>-- Select --</option>
                {departments.map(d => <option key={d.department_id} value={d.department_id}>{d.department_name}</option>)}
              </select>
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[#7a8099] text-xs">Start Date</label>
              <input type="date" className={inputCls} value={form.start_date} onChange={e => setForm({ ...form, start_date: e.target.value })} />
            </div>
            <div className="flex flex-col gap-1">
              <label className="text-[#7a8099] text-xs">Due Date</label>
              <input type="date" className={inputCls} value={form.due_date} onChange={e => setForm({ ...form, due_date: e.target.value })} />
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
              {["ID", "Name", "Start", "Due", "Department", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-[#7a8099] font-medium border-b border-[#2a3040] whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr><td colSpan={6} className="text-center text-[#7a8099] py-6">No projects found.</td></tr>
            )}
            {items.map(p => (
              <tr key={p.project_id} className="border-b border-[#2a3040] last:border-0 hover:bg-[#1e2330] transition-colors">
                <td className="px-4 py-3"><span className="bg-[#1e2330] border border-[#2a3040] text-[#5af0e8] px-2 py-0.5 rounded-full">{p.project_id}</span></td>
                <td className="px-4 py-3">{p.project_name}</td>
                <td className="px-4 py-3">{p.start_date}</td>
                <td className="px-4 py-3">{p.due_date}</td>
                <td className="px-4 py-3">{deptName(p.department)}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(p)} className="bg-[#1e2330] text-[#5af0e8] border border-[#2a3040] text-xs px-3 py-1.5 rounded-md hover:border-[#5af0e8] transition-all cursor-pointer">Edit</button>
                    <button onClick={() => remove(p.project_id)} className={`border text-xs px-3 py-1.5 rounded-md transition-all cursor-pointer ${confirmDelete === p.project_id ? "bg-[#ff5a7a] text-white border-[#ff5a7a]" : "text-[#ff5a7a] border-transparent hover:border-[#ff5a7a] hover:bg-[#ff5a7a18]"}`}>
                      {confirmDelete === p.project_id ? "Sure?" : "Delete"}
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

export default ProjectList;