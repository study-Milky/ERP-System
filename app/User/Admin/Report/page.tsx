"use client";

import { useEffect, useState } from "react";
import "./Report.css";

/* =========================
   TYPE DEFINITION
========================= */
type Sale = {
  id: number;
  date: string;
  amount: number;
  adminId: string;
  branch: string;
};

export default function ReportsPage() {
  const [sales, setSales] = useState<Sale[]>([]);
  const [type, setType] = useState<"daily" | "monthly">("daily");

  /* =========================
     LOAD SALES
  ========================= */
  useEffect(() => {
    const loadSales = () => {
      try {
        const raw = localStorage.getItem("saleData");
        const data: unknown = raw ? JSON.parse(raw) : [];

        if (Array.isArray(data)) {
          setSales(data as Sale[]);
        } else {
          setSales([]);
        }
      } catch (err) {
        console.error("Failed to load sales", err);
        setSales([]);
      }
    };

    loadSales();
    window.addEventListener("storage", loadSales);

    return () => window.removeEventListener("storage", loadSales);
  }, []);

  /* =========================
     DATE FILTER
  ========================= */
  const now = new Date();
  const todayStr = now.toDateString();
  const month = now.getMonth();
  const year = now.getFullYear();

  const filteredSales = sales.filter((s) => {
    if (!s?.date || !s?.amount) return false;

    const d = new Date(s.date);

    if (type === "daily") {
      return d.toDateString() === todayStr;
    }

    return d.getMonth() === month && d.getFullYear() === year;
  });

  const totalSales = filteredSales.reduce(
    (sum, s) => sum + Number(s.amount || 0),
    0
  );

  return (
    <div className="reports-page1">
      <div className="reports-header1">
        <h2>Admin Reports</h2>
        <span>Daily / Monthly Sales Summary</span>
      </div>

      <div className="reports-filter1">
        <button
          className={type === "daily" ? "active" : ""}
          onClick={() => setType("daily")}
        >
          Daily
        </button>
        <button
          className={type === "monthly" ? "active" : ""}
          onClick={() => setType("monthly")}
        >
          Monthly
        </button>
      </div>

      <div className="reports-summary1">
        <div className="card1">
          <h4>Total Sales</h4>
          <p>₹ {totalSales}</p>
        </div>

        <div className="card1">
          <h4>Total Entries</h4>
          <p>{filteredSales.length}</p>
        </div>
      </div>

      <table className="reports-table1">
        <thead>
          <tr>
            <th>Date</th>
            <th>Admin</th>
            <th>Branch</th>
            <th>Amount</th>
          </tr>
        </thead>

        <tbody>
          {filteredSales.length === 0 ? (
            <tr>
              <td colSpan={4}>No data available</td>
            </tr>
          ) : (
            filteredSales.map((s) => (
              <tr key={s.id}>
                <td>{new Date(s.date).toLocaleDateString()}</td>
                <td>{s.adminId}</td>
                <td>{s.branch}</td>
                <td>₹ {s.amount}</td>
              </tr>
            ))
          )}
        </tbody>
      </table>
    </div>
  );
}
