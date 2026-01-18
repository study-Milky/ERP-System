"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { initialSalesData } from "../../Data/salesData";

/* ======================
   TYPE DEFINITIONS
====================== */
type SalesItem = {
  id: number;
  team: string;
  sale: number;
  profit: number;
};

export default function DashboardPage() {
  // ----- Sidebar State -----
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // ----- Dashboard Table State -----
  const [data, setData] = useState<SalesItem[]>(initialSalesData);
  const [form, setForm] = useState({ team: "", sale: "", profit: "" });
  const [editId, setEditId] = useState<number | null>(null);

  // ----- Add or Update -----
  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!form.team || !form.sale || !form.profit) return;

    if (editId) {
      const updated = data.map((item) =>
        item.id === editId
          ? {
              ...item,
              team: form.team,
              sale: Number(form.sale),
              profit: Number(form.profit),
            }
          : item
      );
      setData(updated);
      setEditId(null);
    } else {
      const newItem: SalesItem = {
        id: Date.now(),
        team: form.team,
        sale: Number(form.sale),
        profit: Number(form.profit),
      };
      setData([...data, newItem]);
    }

    setForm({ team: "", sale: "", profit: "" });
  };

  // ----- Edit -----
  const handleEdit = (item: SalesItem) => {
    setForm({ team: item.team, sale: String(item.sale), profit: String(item.profit) });
    setEditId(item.id);
  };

  // ----- Delete -----
  const handleDelete = (id: number) => {
    if (confirm("Are you sure you want to delete?")) {
      const updated = data.filter((item) => item.id !== id);
      setData(updated);
    }
  };

  // ----- Close sidebar on outside click (mobile) -----
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      if (
        window.innerWidth <= 1024 &&
        !target.closest(".sidebar1") &&
        !target.closest(".menu-toggle")
      ) {
        setSidebarOpen(false);
      }
    };

    document.addEventListener("click", handleClickOutside);
    return () => document.removeEventListener("click", handleClickOutside);
  }, []);

  return (
    <div className="dashboard-page1">
      {/* Hamburger Menu for Mobile */}
      <button className="menu-toggle" onClick={() => setSidebarOpen(!sidebarOpen)}>
        ☰
      </button>

      {/* Sidebar */}
      <aside className={`sidebar1 ${sidebarOpen ? "active" : ""}`}>
        <h2 className="sidebar-title1">ERP PANEL</h2>

        <nav className="menu">
          <Link href="/User/Admin" className="menu-item1" onClick={() => setSidebarOpen(false)}>
            Dashboard
            <span>Team sales & performance</span>
          </Link>

          <Link
            href="/User/Admin/Staff"
            className="menu-item1"
            onClick={() => setSidebarOpen(false)}
          >
            Staff Management
            <span>Assigned staff view & manage</span>
          </Link>

          <Link
            href="/User/Admin/Leads"
            className="menu-item1"
            onClick={() => setSidebarOpen(false)}
          >
            Lead Distribution
            <span>Leads assign to executives</span>
          </Link>

          <Link
            href="/User/Admin/Sales"
            className="menu-item1"
            onClick={() => setSidebarOpen(false)}
          >
            Sales Tracking
            <span>Branch-wise sales</span>
          </Link>

          <Link
            href="/User/Admin/Report"
            className="menu-item1"
            onClick={() => setSidebarOpen(false)}
          >
            Reports
            <span>Daily / Monthly summary</span>
          </Link>

          <Link
            href="/User/Admin/Restrictions"
            className="menu-item1"
            onClick={() => setSidebarOpen(false)}
          >
            Restrictions
            <span>No system settings access</span>
          </Link>
        </nav>
      </aside>

      {/* Main Content */}
      <main>
        <div className="dashboard-table1">
          <h2>Team Sales & Profit</h2>

          {/* Form */}
          <form onSubmit={handleSubmit} className="form1">
            <input
              type="text"
              placeholder="Team Name"
              value={form.team}
              onChange={(e) => setForm({ ...form, team: e.target.value })}
              required
            />

            <input
              type="number"
              placeholder="Sale"
              value={form.sale}
              onChange={(e) => setForm({ ...form, sale: e.target.value })}
              required
            />

            <input
              type="number"
              placeholder="Profit"
              value={form.profit}
              onChange={(e) => setForm({ ...form, profit: e.target.value })}
              required
            />

            <button type="submit">{editId ? "Update" : "Add"}</button>
          </form>

          {/* Table */}
          <table className="sales-table">
            <thead>
              <tr>
                <th>Team</th>
                <th>Sale</th>
                <th>Profit</th>
                <th>Actions</th>
              </tr>
            </thead>

            <tbody>
              {data.map((item) => (
                <tr key={item.id}>
                  <td data-label="Team">{item.team}</td>
                  <td data-label="Sale">{item.sale}</td>
                  <td data-label="Profit">{item.profit}</td>
                  <td data-label="Actions">
                    <button onClick={() => handleEdit(item)}>Edit</button>
                    <button onClick={() => handleDelete(item.id)}>Delete</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </main>
    </div>
  );
}
