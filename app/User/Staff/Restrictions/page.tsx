'use client';
import "./restrictions.css";

export default function RestrictionsPage() {
  return (
    <div className="restrictions-page">
      <div className="restrictions-header">
        <div className="left">Restrictions</div>
        <div className="right">Only own data access</div>
      </div>

      <div className="restrictions-body">
        <h2>Access Control Settings</h2>
        <p>
          User can only access their own assigned data. Admin can modify access rules from here.
        </p>

        <div className="settings-box">
          <label>
            <input type="checkbox" defaultChecked />
            Enable only own data access
          </label>

          <label>
            <input type="checkbox" />
            Allow manager override
          </label>

          <button className="save-btn">Save Settings</button>
        </div>
      </div>
    </div>
  );
}
