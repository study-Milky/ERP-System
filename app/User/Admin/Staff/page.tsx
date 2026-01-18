"use client";

import { useEffect, useState } from "react";
import { companies } from "../../../Data/companies";
import './Staff.css'

/* ======================
   TYPE DEFINITION
====================== */
type Staff = {
  id: number;
  company: string;
  name: string;
};

export default function StaffManagementPage() {
  const [selectedCompany, setSelectedCompany] = useState("");
  const [staffName, setStaffName] = useState("");
  const [staffList, setStaffList] = useState<Staff[]>([]);

  /* ======================
     LOAD FROM STORAGE
  ====================== */
  useEffect(() => {
    try {
      const raw = localStorage.getItem("companyStaff");
      const data: unknown = raw ? JSON.parse(raw) : [];

      if (Array.isArray(data)) {
        setStaffList(data as Staff[]);
      } else {
        setStaffList([]);
      }
    } catch (error) {
      console.error("Failed to load staff data", error);
      setStaffList([]);
    }
  }, []);

  /* ======================
     SAVE TO STORAGE
  ====================== */
  const saveToStorage = (data: Staff[]) => {
    localStorage.setItem("companyStaff", JSON.stringify(data));
    setStaffList(data);
  };

  /* ======================
     ADD STAFF
  ====================== */
  const addStaff = () => {
    if (!selectedCompany || !staffName) {
      alert("All fields required");
      return;
    }

    const newStaff: Staff = {
      id: Date.now(),
      company: selectedCompany,
      name: staffName,
    };

    saveToStorage([...staffList, newStaff]);
    setStaffName("");
  };

  /* ======================
     DELETE STAFF
  ====================== */
  const deleteStaff = (id: number) => {
    const filtered = staffList.filter((s) => s.id !== id);
    saveToStorage(filtered);
  };

  return (
    <div className="staff-page">
      {/* Header */}
      <div className="staff-header">
        <h2>Staff Management</h2>
        <h3>Assigned staff view & manage</h3>
      </div>

      {/* Add Staff Form */}
      <div className="staff-form">
        <select
          value={selectedCompany}
          onChange={(e) => setSelectedCompany(e.target.value)}
        >
          <option value="">Select Company</option>
          {companies.map((c) => (
            <option key={c.id} value={c.name}>
              {c.name}
            </option>
          ))}
        </select>

        <input
          type="text"
          placeholder="Staff Name"
          value={staffName}
          onChange={(e) => setStaffName(e.target.value)}
        />

        <button onClick={addStaff}>Assign Staff</button>
      </div>

      {/* Staff Table */}
      <table className="staff-table">
        <thead>
          <tr>
            <th>Company</th>
            <th>Staff Name</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {staffList.length === 0 ? (
            <tr>
              <td colSpan={3}>No staff assigned</td>
            </tr>
          ) : (
            staffList.map((staff) => (
              <tr key={staff.id}>
                <td>{staff.company}</td>
                <td>{staff.name}</td>
                <td>
                  <button
                    className="delete-btn"
                    onClick={() => deleteStaff(staff.id)}
                  >
                    Remove
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
