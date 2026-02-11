import React from "react";
import "./FarmerDashboard.css";

const CommunitySection: React.FC = () => {
  return (
    <div className="section-placeholder">
      <h2>👥 Community Section</h2>
      <p>
        Connect with other farmers, share experiences, and learn from each
        other.
      </p>
      <div
        className="main-card"
        style={{ marginTop: "2rem", textAlign: "left" }}
      >
        <div className="card-header">
          <span className="card-title">Recent Discussions</span>
          <button className="btn-action">+ New Post</button>
        </div>
        <p>💬 Best practices for wheat cultivation - 12 replies</p>
        <p>💬 Organic farming tips - 8 replies</p>
        <p>💬 Dealing with pests naturally - 15 replies</p>
      </div>
      <div
        className="main-card"
        style={{ marginTop: "1.5rem", textAlign: "left" }}
      >
        <div className="card-header">
          <span className="card-title">Farmer Groups</span>
        </div>
        <p>🌾 Wheat Farmers Association - 234 members</p>
        <p>🌾 Organic Farming Group - 189 members</p>
        <p>🌾 Rice Cultivators Network - 312 members</p>
      </div>
    </div>
  );
};

export default CommunitySection;
