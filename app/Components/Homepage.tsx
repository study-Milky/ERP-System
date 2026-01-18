"use client";
import { useRouter } from "next/navigation";


export default function HomePage() {
  const router = useRouter();

  return (
    <section className="hero">
      <div className="overlay"></div>

      <div className="content">
        <h1 className="title">SAF TECH – Software & IT Solutions</h1>

        <p className="subtitle">
          Role-Based Company Management Software (ERP)
        </p>

        {/* LOGIN BUTTON */}
        <div className="btn-wrapper">
          <button
            className="login-btn1"
            onClick={() => router.push("/User/Login")}
          >
            Login to Dashboard
          </button>
        </div>

        <div className="modules">
          {[
            "Super Admin Dashboard",
            "Admin Panel (Role Based)",
            "User / Staff Panel",
            "Sales & Lead Management",
            "Staff & Attendance Management",
            "Profit & Expense Management",
            "Expansion & Growth Reports",
            "Secure Login & Authentication",
            "Role Based Access Control",
            "Responsive Design (Desktop + Mobile)",
          ].map((item, index) => (
            <div
              key={index}
              className="module-card"
              style={{ animationDelay: `${index * 0.15}s` }}
            >
              {index + 1}. {item}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
