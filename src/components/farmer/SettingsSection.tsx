import React from "react";
import "./FarmerDashboard.css";

const SettingsSection: React.FC = () => {
  return (
    <div className="section-placeholder">
      <h2>⚙️ Settings</h2>
      <p>Manage your account settings, preferences, and notifications.</p>
      <div
        className="main-card"
        style={{ marginTop: "2rem", textAlign: "left" }}
      >
        <div className="card-header">
          <span className="card-title">Profile Settings</span>
        </div>
        <p>👤 Name: Rahul Sharma</p>
        <p>📧 Email: rahul@email.com</p>
        <p>📍 Location: Lucknow, UP</p>
        <p>📱 Phone: +91 98765 43210</p>
        <button className="btn-action" style={{ marginTop: "1rem" }}>
          Edit Profile
        </button>
      </div>
      <div
        className="main-card"
        style={{ marginTop: "1.5rem", textAlign: "left" }}
      >
        <div className="card-header">
          <span className="card-title">Notification Preferences</span>
        </div>
        <p>✅ Email Notifications</p>
        <p>✅ SMS Alerts</p>
        <p>✅ Price Updates</p>
        <p>❌ Marketing Messages</p>
        <button className="btn-action" style={{ marginTop: "1rem" }}>
          Update Preferences
        </button>
      </div>
      <div
        className="main-card"
        style={{ marginTop: "1.5rem", textAlign: "left" }}
      >
        <div className="card-header">
          <span className="card-title">Security</span>
        </div>
        <p>🔒 Change Password</p>
        <p>🔐 Two-Factor Authentication</p>
        <p>📜 Privacy Settings</p>
        <button className="btn-action" style={{ marginTop: "1rem" }}>
          Manage Security
        </button>
      </div>
    </div>
  );
};

export default SettingsSection;
