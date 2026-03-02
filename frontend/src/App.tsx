import React, { useState } from "react";
import DepartmentList from "./components/DepartmentList";
import ProjectList from "./components/ProjectList";
import EmployeeList from "./components/EmployeeList";

type Tab = "departments" | "projects" | "employees";
const TABS: Tab[] = ["departments", "projects", "employees"];

const App: React.FC = () => {
  const [tab, setTab] = useState<Tab>("departments");

  return (
    <div className="min-h-screen bg-[#0d0f14] text-[#e8eaf0] font-mono">
      <div className="max-w-5xl mx-auto px-6 py-8">
        <h1 className="font-sans font-extrabold text-4xl tracking-tight text-[#e8ff5a] mb-1">
          Company Portal
        </h1>
        <p className="text-[#7a8099] text-sm mb-10">
          Manage your departments, projects, and employees
        </p>

        {/* Tabs */}
        <div className="flex gap-2 flex-wrap mb-8">
          {TABS.map(t => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={`font-sans font-bold px-5 py-2 rounded-md border-2 text-sm transition-all duration-150 cursor-pointer
                ${tab === t
                  ? "bg-[#e8ff5a] border-[#e8ff5a] text-[#0d0f14]"
                  : "bg-transparent border-[#2a3040] text-[#7a8099] hover:border-[#e8ff5a] hover:text-[#e8ff5a]"
                }`}
            >
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {tab === "departments" && <DepartmentList />}
        {tab === "projects"    && <ProjectList />}
        {tab === "employees"   && <EmployeeList />}
      </div>
    </div>
  );
};

export default App;