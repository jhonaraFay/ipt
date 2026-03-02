import React, { useEffect, useState } from "react";
import { getDepartments, createDepartment, updateDepartment, deleteDepartment } from "../api";
import { Department } from "../types";

const DepartmentList: React.FC = () => {
  const [items, setItems] = useState<Department[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [editing, setEditing] = useState<Department | null>(null);
  const [error, setError] = useState("");
  const blank = { department_name: "", bldg_no: 0, location: 0 };
  const [form, setForm] = useState(blank);

  const load = () => getDepartments().then(setItems).catch(() => setError("Failed to load"));
  useEffect(() => { load(); }, []);

  const openCreate = () => { setEditing(null); setForm(blank); setShowForm(true); };
  const openEdit = (d: Department) => {
    setEditing(d);
    setForm({ department_name: d.department_name, bldg_no: d.bldg_no, location: d.location });
    setShowForm(true);
  };
  const cancel = () => { setShowForm(false); setEditing(null); };

  const save = async () => {
    try {
      if (editing) await updateDepartment(editing.department_id, form);
      else await createDepartment(form);
      cancel(); load();
    } catch { setError("Save failed"); }
  };

  const [confirmDelete, setConfirmDelete] = useState<number | null>(null);

  const remove = async (id: number) => {
    if (confirmDelete !== id) { setConfirmDelete(id); return; }
    try { await deleteDepartment(id); setConfirmDelete(null); load(); } catch { setError("Delete failed"); }
  };

  return (
    <div>
      {/* Header */}
      <div className="flex items-center gap-3 mb-5">
        <h2 className="font-sans font-bold text-xl text-[#e8eaf0]">Departments</h2>
        <span className="text-xs bg-[#1e2330] border border-[#2a3040] text-[#7a8099] px-2 py-0.5 rounded-full">
          {items.length} records
        </span>
        <button
          onClick={openCreate}
          className="ml-auto bg-[#e8ff5a] text-[#0d0f14] font-bold text-sm px-4 py-1.5 rounded-md hover:brightness-110 transition-all cursor-pointer"
        >
          + New
        </button>
      </div>

      {error && <p className="text-[#ff5a7a] text-xs mb-3">{error}</p>}

      {/* Form */}
      {showForm && (
        <div className="bg-[#161a22] border border-[#2a3040] rounded-xl p-5 mb-5">
          <h3 className="font-sans font-bold text-sm text-[#e8ff5a] mb-4">
            {editing ? "Edit Department" : "New Department"}
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { label: "Department Name", key: "department_name", type: "text" },
              { label: "Building No.", key: "bldg_no", type: "number" },
              { label: "Location", key: "location", type: "number" },
            ].map(({ label, key, type }) => (
              <div key={key} className="flex flex-col gap-1">
                <label className="text-[#7a8099] text-xs">{label}</label>
                <input
                  type={type}
                  value={(form as any)[key]}
                  onChange={e => setForm({ ...form, [key]: type === "number" ? +e.target.value : e.target.value })}
                  className="bg-[#1e2330] border border-[#2a3040] text-[#e8eaf0] px-3 py-2 rounded-md text-xs font-mono outline-none focus:border-[#e8ff5a] transition-colors"
                />
              </div>
            ))}
          </div>
          <div className="flex gap-2 mt-4">
            <button onClick={save} className="bg-[#e8ff5a] text-[#0d0f14] font-bold text-xs px-4 py-2 rounded-md hover:brightness-110 transition-all cursor-pointer">Save</button>
            <button onClick={cancel} className="bg-[#1e2330] text-[#7a8099] border border-[#2a3040] text-xs px-4 py-2 rounded-md hover:border-[#7a8099] transition-all cursor-pointer">Cancel</button>
          </div>
        </div>
      )}

      {/* Table */}
      <div className="overflow-x-auto border border-[#2a3040] rounded-xl mb-6">
        <table className="w-full border-collapse text-xs">
          <thead>
            <tr className="bg-[#1e2330]">
              {["ID", "Name", "Bldg No.", "Location", "Actions"].map(h => (
                <th key={h} className="text-left px-4 py-3 text-[#7a8099] font-medium border-b border-[#2a3040] whitespace-nowrap">{h}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {items.length === 0 && (
              <tr><td colSpan={5} className="text-center text-[#7a8099] py-6">No departments found.</td></tr>
            )}
            {items.map(d => (
              <tr key={d.department_id} className="border-b border-[#2a3040] last:border-0 hover:bg-[#1e2330] transition-colors">
                <td className="px-4 py-3"><span className="bg-[#1e2330] border border-[#2a3040] text-[#5af0e8] px-2 py-0.5 rounded-full text-xs">{d.department_id}</span></td>
                <td className="px-4 py-3">{d.department_name}</td>
                <td className="px-4 py-3">{d.bldg_no}</td>
                <td className="px-4 py-3">{d.location}</td>
                <td className="px-4 py-3">
                  <div className="flex gap-2">
                    <button onClick={() => openEdit(d)} className="bg-[#1e2330] text-[#5af0e8] border border-[#2a3040] text-xs px-3 py-1.5 rounded-md hover:border-[#5af0e8] transition-all cursor-pointer">Edit</button>
                    <button onClick={() => remove(d.department_id)} className={`border text-xs px-3 py-1.5 rounded-md transition-all cursor-pointer ${confirmDelete === d.department_id ? "bg-[#ff5a7a] text-white border-[#ff5a7a]" : "text-[#ff5a7a] border-transparent hover:border-[#ff5a7a] hover:bg-[#ff5a7a18]"}`}>
                      {confirmDelete === d.department_id ? "Sure?" : "Delete"}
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

export default DepartmentList;