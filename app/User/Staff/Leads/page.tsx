'use client';

import { useState } from "react";
import "./Leads.css";

/* Lead Type */
interface Lead {
  id: number;
  name: string;
  email: string;
  status: string;
}

export default function LeadsPage() {

  const [leads, setLeads] = useState<Lead[]>([
    { id: 1, name: "Rahul Patel", email: "rahul@gmail.com", status: "Assigned" },
    { id: 2, name: "Neha Shah", email: "neha@gmail.com", status: "Assigned" }
  ]);

  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");

  // Add Lead
  const addLead = () => {
    if (!name || !email) return;

    const newLead: Lead = {
      id: Date.now(),
      name,
      email,
      status: "Assigned"
    };

    setLeads([...leads, newLead]);
    setName("");
    setEmail("");
  };

  // Delete Lead
  const deleteLead = (id: number) => {
    const filtered = leads.filter((lead) => lead.id !== id);
    setLeads(filtered);
  };

  return (
    <div className="leads-container">

      {/* Header */}
      <div className="leads-header">
        <div className="left">Leads</div>
        <div className="right">Only assigned leads</div>
      </div>

      {/* Create Lead */}
      <div className="create-lead">
        <h3>Create Lead</h3>
        <div className="form">
          <input
            type="text"
            placeholder="Lead Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />

          <input
            type="email"
            placeholder="Lead Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />

          <button onClick={addLead}>Add Lead</button>
        </div>
      </div>

      {/* Leads Table */}
      <table>
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Status</th>
            <th>Delete</th>
          </tr>
        </thead>

        <tbody>
          {leads.map((lead) => (
            <tr key={lead.id}>
              <td>{lead.name}</td>
              <td>{lead.email}</td>
              <td>{lead.status}</td>
              <td>
                <button
                  className="delete-btn1"
                  onClick={() => deleteLead(lead.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

    </div>
  );
}
