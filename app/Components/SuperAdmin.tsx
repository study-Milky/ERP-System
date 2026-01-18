"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function SuperAdminDashboard() {
  const pathname = usePathname();

  const menu = [
    { name: "Dashboard", path: "/User/SuperAdmin" },
    { name: "Role Management", path: "/User/SuperAdmin/Rolemanage" },
    { name: "Branch Control", path: "/User/SuperAdmin/Branch" },
    { name: "Full Access", path: "/User/SuperAdmin/Fullaccess" },
    { name: "Reports", path: "/User/SuperAdmin/Reports" },
    { name: "Expansion Control", path: "/User/SuperAdmin/expansion" },
    { name: "Settings", path: "/User/SuperAdmin/Setting" },
  ];

  const cards = [
    { title: "Total Sales", value: "₹ 12,50,000", sub: "This Month" },
    { title: "Total Profit", value: "₹ 3,40,000", sub: "Net Profit" },
    { title: "Total Expense", value: "₹ 1,90,000", sub: "Operational Cost" },
    { title: "Total Staff", value: "128", sub: "Active Employees" },
    { title: "Growth", value: "+18%", sub: "Compared to Last Month" },
  ];

  return (
    <div className="superadmin-layout">
      {/* ===== Sidebar ===== */}
      <aside className="superadmin-sidebar">
        <h2 className="sidebar-title">SUPER ADMIN</h2>

        <ul className="sidebar-menu">
          {menu.map((item, index) => (
            <li key={index}>
              <Link
                href={item.path}
                className={
                  pathname === item.path
                    ? "sidebar-link active"
                    : "sidebar-link"
                }
              >
                {item.name}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* ===== Main Content ===== */}
      <main className="superadmin-content">
        <h1 className="page-title">Dashboard</h1>

        <div className="dashboard-cards">
          {cards.map((card, index) => (
            <div className="dashboard-card" key={index}>
              <h3>{card.title}</h3>
              <h2>{card.value}</h2>
              <p>{card.sub}</p>
            </div>
          ))}
        </div>
      </main>
    </div>
  );
}
