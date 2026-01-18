"use client";

import { FormEvent, useEffect, useState } from "react";
import { useRouter } from "next/navigation";

/* =========================
   ROLE TYPES
========================= */
const validRoles = ["superadmin", "admin", "staff"] as const;
type Role = typeof validRoles[number];

/* =========================
   CREDENTIALS
========================= */
const CREDENTIALS: Record<
  Role,
  { email: string; password: string; redirect: string }
> = {
  superadmin: {
    email: "superadmin@saftech.com",
    password: "Super@123",
    redirect: "/User/SuperAdmin",
  },
  admin: {
    email: "admin@saftech.com",
    password: "Admin@123",
    redirect: "/User/Admin",
  },
  staff: {
    email: "staff@saftech.com",
    password: "Staff@123",
    redirect: "/User/Staff",
  },
};

export default function LoginPage() {
  const router = useRouter();

  const [role, setRole] = useState<Role>("superadmin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  /* =========================
     ROLE VALIDATION
  ========================= */
  useEffect(() => {
    if (!validRoles.includes(role)) {
      setRole("superadmin");
    }
  }, [role]);

  /* =========================
     LOGIN HANDLER
  ========================= */
  const handleLogin = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    try {
      const selectedRole = CREDENTIALS[role];

      const trimmedEmail = email.trim();
      const trimmedPassword = password.trim();

      if (
        trimmedEmail === selectedRole.email &&
        trimmedPassword === selectedRole.password
      ) {
        localStorage.setItem("isAuthenticated", "true");
        localStorage.setItem("userRole", role);
        localStorage.setItem("userEmail", trimmedEmail);

        router.push(selectedRole.redirect);
      } else {
        setError("Invalid email or password");
      }
    } catch (err) {
      console.error(err);
      setError("Login failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  /* =========================
     UI
  ========================= */
  return (
    <div className="login-container">
      <div className="login-card">
        <h2>ERP Login</h2>
        <p>Role Based Company Management System</p>

        <form onSubmit={handleLogin}>
          {/* ROLE */}
          <label>Role</label>
          <select
            value={role}
            onChange={(e) => setRole(e.target.value as Role)}
            disabled={isLoading}
          >
            <option value="superadmin">Super Admin</option>
            <option value="admin">Admin</option>
            <option value="staff">Staff</option>
          </select>

          {/* EMAIL */}
          <label>Email</label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            disabled={isLoading}
            required
          />

          {/* PASSWORD */}
          <label>Password</label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            disabled={isLoading}
            required
          />

          {/* ERROR */}
          {error && <p style={{ color: "red" }}>{error}</p>}

          {/* BUTTON */}
          <button type="submit" disabled={isLoading}>
            {isLoading ? "Logging in..." : "Login"}
          </button>
        </form>

        <p style={{ marginTop: "10px" }}>
          © SAF TECH – Software & IT Solutions
        </p>
      </div>
    </div>
  );
}
