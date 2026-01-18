"use client";

import { useEffect, useState } from "react";
import { executives } from "../../../Data/executives";
import './Leads.css'

/* =========================
   TYPES
========================= */
type Lead = {
  id: number;
  leadName: string;
  executive: string;
  status: string;
};

export default function LeadDistributionPage() {
  const [leadName, setLeadName] = useState<string>("");
  const [executive, setExecutive] = useState<string>("");
  const [leads, setLeads] = useState<Lead[]>([]);

  /* =========================
     LOAD LEADS (SAFE)
  ========================= */
  useEffect(() => {
    try {
      const storedLeads = localStorage.getItem("leads");

      if (!storedLeads) return;

      const parsedLeads: Lead[] = JSON.parse(storedLeads);
      setLeads(parsedLeads);
    } catch (error) {
      console.error("Failed to load leads", error);
      setLeads([]);
    }
  }, []);

  /* =========================
     SAVE LEADS
  ========================= */
  const saveLeads = (data: Lead[]) => {
    localStorage.setItem("leads", JSON.stringify(data));
    setLeads(data);
  };

  /* =========================
     ASSIGN LEAD
  ========================= */
  const assignLead = () => {
    if (!leadName || !executive) {
      alert("All fields required");
      return;
    }

    const newLead: Lead = {
      id: Date.now(),
      leadName,
      executive,
      status: "Assigned",
    };

    saveLeads([...leads, newLead]);
    setLeadName("");
    setExecutive("");
  };

  /* =========================
     REMOVE LEAD
  ========================= */
  const removeLead = (id: number) => {
    saveLeads(leads.filter((l) => l.id !== id));
  };

  return (
    <div className="lead-page">
      {/* HEADER */}
      <div className="lead-header">
        <h2>Lead Distribution</h2>
        <span>Leads assign to executives</span>
      </div>

      {/* FORM */}
      <div className="lead-form">
        <input
          type="text"
          placeholder="Lead Name / Client Name"
          value={leadName}
          onChange={(e) => setLeadName(e.target.value)}
        />

        <select
          value={executive}
          onChange={(e) => setExecutive(e.target.value)}
        >
          <option value="">Select Executive</option>
          {executives.map((e) => (
            <option key={e.id} value={e.name}>
              {e.name}
            </option>
          ))}
        </select>

        <button onClick={assignLead}>Assign Lead</button>
      </div>

      {/* TABLE */}
      <table className="lead-table">
        <thead>
          <tr>
            <th>Lead</th>
            <th>Executive</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {leads.length === 0 && (
            <tr>
              <td colSpan={4}>No leads assigned</td>
            </tr>
          )}

          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>{lead.leadName}</td>
              <td>{lead.executive}</td>
              <td>{lead.status}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => removeLead(lead.id)}
                >
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
