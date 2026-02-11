import React from "react";

interface ConsumerSettingsProps {
  userId: string;
}

const ConsumerSettings: React.FC<ConsumerSettingsProps> = ({ userId }) => {
  return (
    <div className="section-container">
      <div className="section-header">
        <h1>Settings</h1>
        <p>Manage your account preferences</p>
      </div>

      <div className="settings-section">
        <h3>Profile Information</h3>
        <div className="form-group">
          <label>Name</label>
          <input type="text" placeholder="Your name" />
        </div>
        <div className="form-group">
          <label>Email</label>
          <input type="email" placeholder="your@email.com" />
        </div>
        <div className="form-group">
          <label>Phone</label>
          <input type="tel" placeholder="+91 XXXXX XXXXX" />
        </div>
        <button className="btn-save">Save Changes</button>
      </div>

      <div className="settings-section">
        <h3>Notifications</h3>
        <div className="checkbox-group">
          <label>
            <input type="checkbox" defaultChecked />
            Email notifications for new orders
          </label>
        </div>
        <div className="checkbox-group">
          <label>
            <input type="checkbox" defaultChecked />
            SMS notifications for deliveries
          </label>
        </div>
      </div>
    </div>
  );
};

export default ConsumerSettings;
