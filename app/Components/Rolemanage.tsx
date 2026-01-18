"use client";

import { useEffect, useState, FormEvent } from "react";

/* =========================
   TYPES
========================= */
type UserRole = "admin" | "staff";

type User = {
  id: number;
  role: UserRole;
  name: string;
  email: string;
  branch: string;
};

export default function RoleManagementPage() {
  const [role, setRole] = useState<UserRole>("admin");
  const [name, setName] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [branch, setBranch] = useState<string>("");
  const [users, setUsers] = useState<User[]>([]);

  /* =========================
     LOAD USERS SAFELY
  ========================= */
  useEffect(() => {
    try {
      const storedUsers = localStorage.getItem("users");

      if (!storedUsers) return;

      const parsedUsers: User[] = JSON.parse(storedUsers);
      setUsers(parsedUsers);
    } catch (error) {
      console.error("Failed to load users", error);
      setUsers([]);
    }
  }, []);

  /* =========================
     SUBMIT HANDLER
  ========================= */
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const newUser: User = {
      id: Date.now(),
      role,
      name,
      email,
      branch,
    };

    const updatedUsers = [...users, newUser];
    setUsers(updatedUsers);

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    alert(`${role.toUpperCase()} created successfully`);

    setName("");
    setEmail("");
    setBranch("");
  };

  return (
    <div className="role-page">
      {/* HEADER */}
      <div className="role-header">
        <h1>Role Management</h1>
        <p>Admin / Staff create & assign</p>
      </div>

      {/* CREATE FORM */}
      <div className="role-card">
        <h2>Create User</h2>

        <form onSubmit={handleSubmit} className="role-form">
          <div className="form-group">
            <label>Select Role</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value as UserRole)}
            >
              <option value="admin">Admin</option>
              <option value="staff">Staff</option>
            </select>
          </div>

          <div className="form-group">
            <label>Full Name</label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter name"
              required
            />
          </div>

          <div className="form-group">
            <label>Email</label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter email"
              required
            />
          </div>

          <div className="form-group">
            <label>Assign Branch</label>
            <select
              value={branch}
              onChange={(e) => setBranch(e.target.value)}
              required
            >
              <option value="">Select Branch</option>
              <option value="Ahmedabad">Ahmedabad</option>
              <option value="Surat">Surat</option>
              <option value="Rajkot">Rajkot</option>
            </select>
          </div>

          <button type="submit" className="create-btn">
            Create {role}
          </button>
        </form>
      </div>

      {/* USER LIST */}
      <div className="role-card">
        <h2>Created Users</h2>

        {users.length === 0 ? (
          <p>No users created yet.</p>
        ) : (
          <table className="user-table">
            <thead>
              <tr>
                <th>Role</th>
                <th>Name</th>
                <th>Email</th>
                <th>Branch</th>
              </tr>
            </thead>
            <tbody>
              {users.map((user) => (
                <tr key={user.id}>
                  <td>{user.role}</td>
                  <td>{user.name}</td>
                  <td>{user.email}</td>
                  <td>{user.branch}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}
