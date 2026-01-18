"use client";

import { useState, useEffect } from "react";

/* Report Type */
interface Report {
  id: number;
  company: string;
  branch: string;
  reportTitle: string;
  reportData: string;
}

export default function ReportsPage() {
  const [company, setCompany] = useState<string>("");
  const [branch, setBranch] = useState<string>("");
  const [reportTitle, setReportTitle] = useState<string>("");
  const [reportData, setReportData] = useState<string>("");
  const [reports, setReports] = useState<Report[]>([]);

  // Load from localStorage (Safe)
  useEffect(() => {
    const saved = localStorage.getItem("reportsData");
    if (saved) {
      setReports(JSON.parse(saved));
    } else {
      setReports([]);
    }
  }, []);

  const saveToLocal = (data: Report[]) => {
    localStorage.setItem("reportsData", JSON.stringify(data));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newReport: Report = {
      id: Date.now(),
      company,
      branch,
      reportTitle,
      reportData,
    };

    const updated = [...reports, newReport];
    setReports(updated);
    saveToLocal(updated);

    setCompany("");
    setBranch("");
    setReportTitle("");
    setReportData("");
  };

  // Delete Report
  const handleDelete = (id: number) => {
    const confirmDelete = confirm("Are you sure you want to delete this report?");
    if (!confirmDelete) return;

    const updated = reports.filter((r) => r.id !== id);
    setReports(updated);
    saveToLocal(updated);
  };

  return (
    <div className="reports-page">
      {/* Header */}
      <div className="reports-header">
        <h1>Reports</h1>
        <p>Company-wise, Branch-wise reports</p>
      </div>

      {/* Add Report */}
      <div className="reports-card">
        <h2>Add Report</h2>

        <form onSubmit={handleSubmit} className="reports-form">
          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Branch Name"
            value={branch}
            onChange={(e) => setBranch(e.target.value)}
            required
          />

          <input
            type="text"
            placeholder="Report Title"
            value={reportTitle}
            onChange={(e) => setReportTitle(e.target.value)}
            required
          />

          <textarea
            placeholder="Report Data"
            value={reportData}
            onChange={(e) => setReportData(e.target.value)}
            required
          ></textarea>

          <button type="submit">Save Report</button>
        </form>
      </div>

      {/* Reports List */}
      <div className="reports-card">
        <h2>Reports List</h2>

        {reports.length === 0 ? (
          <p>No reports found.</p>
        ) : (
          <table className="reports-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Branch</th>
                <th>Title</th>
                <th>Data</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {reports.map((r) => (
                <tr key={r.id}>
                  <td>{r.company}</td>
                  <td>{r.branch}</td>
                  <td>{r.reportTitle}</td>
                  <td>{r.reportData}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(r.id)}
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
