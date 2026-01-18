'use client';

import { useState, useEffect } from "react";
import Link from "next/link";

/* Work Type */
interface Work {
  id: number;
  title: string;
  employee: string;
  status: string;
}

export default function EmployeeDashboard() {

  // ================= State =================
  const [works, setWorks] = useState<Work[]>([]);
  const [title, setTitle] = useState<string>("");
  const [employee, setEmployee] = useState<string>("");

  // ================= Load from localStorage =================
  useEffect(() => {
    const saved = localStorage.getItem("assignedWorks");

    if (saved) {
      setWorks(JSON.parse(saved));
    } else {
      setWorks([]);
    }
  }, []);

  // ================= Save to localStorage =================
  useEffect(() => {
    localStorage.setItem("assignedWorks", JSON.stringify(works));
  }, [works]);

  // ================= Add Work =================
  const addWork = () => {
    if (!title || !employee) {
      alert("Please enter work title and employee name");
      return;
    }

    const newWork: Work = {
      id: Date.now(),
      title,
      employee,
      status: "Pending",
    };

    setWorks([...works, newWork]);
    setTitle("");
    setEmployee("");
  };

  // ================= Delete Work =================
  const deleteWork = (id: number) => {
    const updatedWorks = works.filter(work => work.id !== id);
    setWorks(updatedWorks);
  };

  return (
    <div className="employee-page">

      {/* ================= Header ================= */}
      <div className="dashboard-header">
        <h2>Dashboard</h2>
        <h2>Assigned Work Overview</h2>
      </div>

      {/* ================= Assign Work Form ================= */}
      <div className="work-form">
        <input 
          placeholder="Work Title"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        <input 
          placeholder="Assign To (Employee)"
          value={employee}
          onChange={(e) => setEmployee(e.target.value)}
        />
        <button onClick={addWork}>Assign Work</button>
      </div>

      {/* ================= Work Table ================= */}
      <table className="work-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Work</th>
            <th>Assigned To</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {works.length === 0 ? (
            <tr>
              <td colSpan={5}>No work assigned yet</td>
            </tr>
          ) : (
            works.map((work, index) => (
              <tr key={work.id}>
                <td>{index + 1}</td>
                <td>{work.title}</td>
                <td>{work.employee}</td>
                <td>{work.status}</td>
                <td>
                  <button className="delete-btn2" onClick={() => deleteWork(work.id)}>
                    Delete
                  </button>
                </td>
              </tr>
            ))
          )}
        </tbody>
      </table>

      {/* ================= Employee Menu ================= */}
      <h1 className="page-title">Employee Panel</h1>

      <div className="menu-table">
        <Link href="/User/Staff" className="menu-row">
          <div className="menu-left">Dashboard</div>
          <div className="menu-right">Assigned work overview</div>
        </Link>

        <Link href="/User/Staff/Tasks" className="menu-row">
          <div className="menu-left">Tasks</div>
          <div className="menu-right">Task view & status update</div>
        </Link>

        <Link href="/User/Staff/Leads" className="menu-row">
          <div className="menu-left">Leads</div>
          <div className="menu-right">Only assigned leads</div>
        </Link>

        <Link href="/User/Staff/Attendance" className="menu-row">
          <div className="menu-left">Attendance</div>
          <div className="menu-right">Punch in / Punch out</div>
        </Link>

        <Link href="/User/Staff/Profile" className="menu-row">
          <div className="menu-left">Profile</div>
          <div className="menu-right">Own profile management</div>
        </Link>

        <Link href="/User/Staff/Restrictions" className="menu-row">
          <div className="menu-left">Restrictions</div>
          <div className="menu-right">Only own data access</div>
        </Link>
      </div>

    </div>
  );
}
