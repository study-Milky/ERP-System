"use client";

import { useEffect, useState, FormEvent } from "react";

/* =========================
   TYPES
========================= */
type Branch = {
  id: number;
  branchName: string;
  department: string;
};

export default function BranchControlPage() {
  const [branchName, setBranchName] = useState<string>("");
  const [department, setDepartment] = useState<string>("");
  const [branches, setBranches] = useState<Branch[]>([]);

  /* =========================
     LOAD FROM LOCAL STORAGE (SAFE)
  ========================= */
  useEffect(() => {
    try {
      const storedBranches = localStorage.getItem("branches");

      if (!storedBranches) return;

      const parsedBranches: Branch[] = JSON.parse(storedBranches);
      setBranches(parsedBranches);
    } catch (error) {
      console.error("Failed to load branches", error);
      setBranches([]);
    }
  }, []);

  /* =========================
     SUBMIT HANDLER
  ========================= */
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newBranch: Branch = {
      id: Date.now(),
      branchName,
      department,
    };

    const updatedBranches = [...branches, newBranch];
    setBranches(updatedBranches);

    localStorage.setItem("branches", JSON.stringify(updatedBranches));

    setBranchName("");
    setDepartment("");
  };

  return (
    <div className="branch-page">
      {/* HEADER */}
      <div className="branch-header">
        <h1>Branch Control</h1>
        <p>Multiple branches / departments</p>
      </div>

      {/* ADD FORM */}
      <div className="branch-card">
        <h2>Add New Branch</h2>

        <form onSubmit={handleSubmit} className="branch-form">
          <div className="form-group">
            <label>Branch Name</label>
            <input
              type="text"
              value={branchName}
              onChange={(e) => setBranchName(e.target.value)}
              placeholder="Enter branch name"
              required
            />
          </div>

          <div className="form-group">
            <label>Department</label>
            <input
              type="text"
              value={department}
              onChange={(e) => setDepartment(e.target.value)}
              placeholder="Enter department"
              required
            />
          </div>

          <button type="submit" className="save-btn">
            Save Branch
          </button>
        </form>
      </div>

      {/* LIST */}
      <div className="branch-card">
        <h2>Branch List</h2>

        {branches.length === 0 ? (
          <p>No branches added yet.</p>
        ) : (
          <table className="branch-table">
            <thead>
              <tr>
                <th>Branch Name</th>
                <th>Department</th>
              </tr>
            </thead>
            <tbody>
              {branches.map((b) => (
                <tr key={b.id}>
                  <td>{b.branchName}</td>
                  <td>{b.department}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
