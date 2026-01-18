"use client";

import "./Restrictions.css";

export default function RestrictionsPage() {
  return (
    <div className="restriction-page">
      <div className="restriction-card">
        <div className="restriction-left">
          <h2>Restrictions</h2>
        </div>

        <div className="restriction-right">
          <h3>No system settings access</h3>
          <p>You are not allowed to access admin or system configuration.</p>
        </div>
      </div>
    </div>
  );
}
