"use client";

import { useState, useEffect } from "react";

/* Growth Record Type */
interface GrowthRecord {
  id: number;
  company: string;
  year: string;
  revenue: string;
  plan: string;
}

export default function ExpansionControlPage() {
  const [company, setCompany] = useState<string>("");
  const [year, setYear] = useState<string>("");
  const [revenue, setRevenue] = useState<string>("");
  const [plan, setPlan] = useState<string>("");
  const [growthData, setGrowthData] = useState<GrowthRecord[]>([]);

  // Load from localStorage (Safe)
  useEffect(() => {
    const saved = localStorage.getItem("growthData");
    if (saved) {
      setGrowthData(JSON.parse(saved));
    } else {
      setGrowthData([]);
    }
  }, []);

  const saveToLocal = (data: GrowthRecord[]) => {
    localStorage.setItem("growthData", JSON.stringify(data));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    const newRecord: GrowthRecord = {
      id: Date.now(),
      company,
      year,
      revenue,
      plan,
    };

    const updated = [...growthData, newRecord];
    setGrowthData(updated);
    saveToLocal(updated);

    setCompany("");
    setYear("");
    setRevenue("");
    setPlan("");
  };

  const handleDelete = (id: number) => {
    const updated = growthData.filter((g) => g.id !== id);
    setGrowthData(updated);
    saveToLocal(updated);
  };

  return (
    <div className="expansion-page">

      {/* Header */}
      <div className="expansion-header">
        <h1>Expansion Control</h1>
        <p>Growth analysis & planning</p>
      </div>

      {/* Add Growth Data */}
      <div className="expansion-card">
        <h2>Add Growth Data</h2>

        <form onSubmit={handleSubmit} className="expansion-form">
          <input
            type="text"
            placeholder="Company Name"
            value={company}
            onChange={(e) => setCompany(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Year"
            value={year}
            onChange={(e) => setYear(e.target.value)}
            required
          />

          <input
            type="number"
            placeholder="Revenue (in Lakhs)"
            value={revenue}
            onChange={(e) => setRevenue(e.target.value)}
            required
          />

          <textarea
            placeholder="Expansion / Growth Plan"
            value={plan}
            onChange={(e) => setPlan(e.target.value)}
            required
          ></textarea>

          <button type="submit">Save Growth Data</button>
        </form>
      </div>

      {/* Growth List */}
      <div className="expansion-card">
        <h2>Company Growth Records</h2>

        {growthData.length === 0 ? (
          <p>No growth data found.</p>
        ) : (
          <table className="expansion-table">
            <thead>
              <tr>
                <th>Company</th>
                <th>Year</th>
                <th>Revenue (Lakhs)</th>
                <th>Growth Plan</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {growthData.map((g) => (
                <tr key={g.id}>
                  <td>{g.company}</td>
                  <td>{g.year}</td>
                  <td>{g.revenue}</td>
                  <td>{g.plan}</td>
                  <td>
                    <button
                      className="delete-btn"
                      onClick={() => handleDelete(g.id)}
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
