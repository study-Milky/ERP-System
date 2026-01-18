"use client";

import { useEffect, useState } from "react";
import "./Setting.css";

/* Module Permission Type */
interface Modules {
  dashboard: boolean;
  roleManagement: boolean;
  branchControl: boolean;
  fullAccess: boolean;
  reports: boolean;
  expansion: boolean;
  settings: boolean;
}

export default function SuperAdminSettingsPage() {
  const [companyName, setCompanyName] = useState<string>("");
  const [systemStatus, setSystemStatus] = useState<string>("active");

  const [modules, setModules] = useState<Modules>({
    dashboard: true,
    roleManagement: true,
    branchControl: true,
    fullAccess: true,
    reports: true,
    expansion: true,
    settings: true,
  });

  // Load from localStorage (Safe)
  useEffect(() => {
    const savedSettings = localStorage.getItem("superAdminSettings");
    const savedPermissions = localStorage.getItem("permissions");

    if (savedSettings) {
      const parsed = JSON.parse(savedSettings);
      setCompanyName(parsed.companyName || "");
      setSystemStatus(parsed.systemStatus || "active");
      setModules(parsed.modules || modules);
    }

    if (savedPermissions) {
      setModules(JSON.parse(savedPermissions));
    }
  }, []);

  const toggleModule = (key: keyof Modules) => {
    setModules({ ...modules, [key]: !modules[key] });
  };

  const handleSave = () => {
    const data = {
      companyName,
      systemStatus,
      modules,
    };

    localStorage.setItem("superAdminSettings", JSON.stringify(data));
    localStorage.setItem("permissions", JSON.stringify(modules));

    alert("Settings & Permissions saved successfully");
  };

  return (
    <div className="settings-container">
      <h1 className="settings-title">Super Admin Settings</h1>

      <div className="settings-card">
        <h2>Company Settings</h2>

        <label>Company Name</label>
        <input
          type="text"
          value={companyName}
          onChange={(e) => setCompanyName(e.target.value)}
        />

        <label>System Status</label>
        <select
          value={systemStatus}
          onChange={(e) => setSystemStatus(e.target.value)}
        >
          <option value="active">Active</option>
          <option value="maintenance">Maintenance</option>
          <option value="disabled">Disabled</option>
        </select>
      </div>

      <div className="settings-card">
        <h2>Feature Permissions</h2>

        {Object.keys(modules).map((key) => (
          <div className="feature-row" key={key}>
            <span>{key}</span>
            <input
              type="checkbox"
              checked={modules[key as keyof Modules]}
              onChange={() => toggleModule(key as keyof Modules)}
            />
          </div>
        ))}
      </div>

      <div className="settings-actions">
        <button className="save-btn" onClick={handleSave}>
          Save Permissions
        </button>
      </div>
    </div>
  );
}
