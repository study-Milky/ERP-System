"use client";

import { useEffect, useState } from "react";

/* =========================
   TYPES
========================= */
type SuperAdminSettings = {
  companyName?: string;
};

export default function SuperAdminDashboard() {
  const [companyName, setCompanyName] = useState<string>("");

  /* =========================
     LOAD SETTINGS SAFELY
  ========================= */
  useEffect(() => {
    try {
      const storedSettings = localStorage.getItem("superAdminSettings");

      if (!storedSettings) return;

      const settings: SuperAdminSettings = JSON.parse(storedSettings);

      if (settings?.companyName) {
        setCompanyName(settings.companyName);
      }
    } catch (error) {
      console.error("Failed to load Super Admin settings", error);
    }
  }, []);

  return (
    <div className="dashboard-container">
      {/* ================= TOP STRIP ================= */}
      <div className="dashboard-strip">
        <div className="strip-left">
          {companyName || "Dashboard"}
        </div>
        <div className="strip-right">
          Total Sales, Profit, Expense, Staff, Growth
        </div>
      </div>

      {/* ================= SUMMARY CARDS ================= */}
      <div className="summary-grid">
        <div className="summary-card">
          Total Sales
          <span>₹ 4,50,000</span>
        </div>
        <div className="summary-card">
          Total Profit
          <span>₹ 1,20,000</span>
        </div>
        <div className="summary-card">
          Total Expense
          <span>₹ 3,30,000</span>
        </div>
        <div className="summary-card">
          Total Staff
          <span>28</span>
        </div>
        <div className="summary-card">
          Growth
          <span>+18%</span>
        </div>
      </div>

      {/* ================= SALES TABLE ================= */}
      <div className="sales-section">
        <h2>Total Sales Details</h2>

        <table className="sales-table">
          <thead>
            <tr>
              <th>Date</th>
              <th>Invoice No</th>
              <th>Client</th>
              <th>Service</th>
              <th>Amount</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td>05-01-2026</td>
              <td>INV-1021</td>
              <td>ABC Pvt Ltd</td>
              <td>ERP Software</td>
              <td>₹ 1,20,000</td>
              <td className="paid">Paid</td>
            </tr>
            <tr>
              <td>08-01-2026</td>
              <td>INV-1022</td>
              <td>XYZ Solutions</td>
              <td>CRM System</td>
              <td>₹ 85,000</td>
              <td className="paid">Paid</td>
            </tr>
            <tr>
              <td>10-01-2026</td>
              <td>INV-1023</td>
              <td>Delta Corp</td>
              <td>Website Development</td>
              <td>₹ 60,000</td>
              <td className="pending">Pending</td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
